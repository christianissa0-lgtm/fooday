-- Fooday: hele databasen. Kør filen én gang i Supabase (SQL Editor). Den kan køres igen uden at slette data.
-- Nederst i resultatet står din egen startkode. Den gør dig til administrator.
--
-- Sikkerhed: ingen tabel kan læses eller skrives direkte. Alt går gennem funktionerne herunder,
-- og de finder selv ud af, hvilken familie brugeren hører til.
create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;
create schema if not exists priv;
revoke all on schema priv from public;

create table if not exists public.mp_families(
  id uuid primary key default gen_random_uuid(), name text not null, label text not null default '',
  active boolean not null default true, created_at timestamptz not null default now(), last_seen timestamptz);
create table if not exists public.mp_members(
  user_id uuid primary key references auth.users(id) on delete cascade,
  family uuid references public.mp_families(id) on delete cascade,
  owner boolean not null default false, admin boolean not null default false,
  consent_at timestamptz not null default now());
create index if not exists mp_members_family on public.mp_members(family);
create table if not exists public.mp_invites(
  code text primary key, label text not null default '', family uuid references public.mp_families(id) on delete cascade,
  makes_admin boolean not null default false, created_by uuid references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(), expires_at timestamptz not null, used_at timestamptz);
create table if not exists public.mp_docs(
  family uuid not null references public.mp_families(id) on delete cascade, col text not null, id text not null,
  data jsonb, rev bigint not null default 0, updated_at timestamptz not null default now(), primary key(family,col,id));
create index if not exists mp_docs_changed on public.mp_docs(family,updated_at);
create table if not exists public.mp_files(
  id uuid primary key default gen_random_uuid(), family uuid not null references public.mp_families(id) on delete cascade,
  data text not null, created_at timestamptz not null default now());
create index if not exists mp_files_family on public.mp_files(family);
create table if not exists public.mp_resets(
  user_id uuid primary key references auth.users(id) on delete cascade, hash text not null, expires_at timestamptz not null, tries int not null default 0);
create sequence if not exists public.mp_rev;
create table if not exists public.mp_settings(one boolean primary key default true check(one), open boolean not null default true);
insert into public.mp_settings default values on conflict do nothing;
alter table public.mp_settings enable row level security;
revoke all on public.mp_settings from public,anon,authenticated;

alter table public.mp_families enable row level security;
alter table public.mp_members enable row level security;
alter table public.mp_invites enable row level security;
alter table public.mp_docs enable row level security;
alter table public.mp_files enable row level security;
alter table public.mp_resets enable row level security;
revoke all on public.mp_families,public.mp_members,public.mp_invites,public.mp_docs,public.mp_files,public.mp_resets from public,anon,authenticated;
revoke all on sequence public.mp_rev from public,anon,authenticated;

-- Hjælpere, der ikke kan kaldes udefra
create or replace function priv.code(n int) returns text language sql volatile set search_path='' as $$
  select string_agg(substr('ABCDEFGHJKMNPQRSTVWXYZ23456789',1+(get_byte(b,i)%30),1),'') from (select extensions.gen_random_bytes(n) b) x, generate_series(0,n-1) i $$;
create or replace function priv.clean(c text) returns text language sql immutable set search_path='' as $$
  select upper(regexp_replace(coalesce(c,''),'[^A-Za-z0-9]','','g')) $$;
-- Brugerens familie. Fejler, hvis man ikke er logget ind, ikke har en familie, eller adgangen er sat på pause.
create or replace function priv.fam() returns uuid language plpgsql stable security definer set search_path='' as $$
declare f uuid; a boolean; begin
  select m.family,x.active into f,a from public.mp_members m join public.mp_families x on x.id=m.family where m.user_id=auth.uid();
  if f is null then raise exception 'no_family'; end if;
  if not a then raise exception 'paused'; end if;
  return f; end $$;
create or replace function priv.need_admin() returns void language plpgsql stable security definer set search_path='' as $$
begin if not exists(select 1 from public.mp_members where user_id=auth.uid() and admin) then raise exception 'not_admin'; end if; end $$;
create or replace function priv.merge(a jsonb,b jsonb) returns jsonb language plpgsql immutable set search_path='' as $$
declare k text; v jsonb; r jsonb:=a; begin
  if jsonb_typeof(a) is distinct from 'object' or jsonb_typeof(b) is distinct from 'object' then return b; end if;
  for k,v in select * from jsonb_each(b) loop r:=jsonb_set(r,array[k],case when r?k then priv.merge(r->k,v) else v end,true); end loop;
  return r; end $$;
create or replace function priv.check_doc(c text,i text,d jsonb) returns void language plpgsql immutable set search_path='' as $$
begin
  if c is null or c not in('people','state','days','year','weights','logs','shop','photos','tasks','packs') or i is null or i!~'^[A-Za-z0-9_.-]{1,80}$' then raise exception 'bad_path'; end if;
  if d is not null and (jsonb_typeof(d)<>'object' or length(d::text)>400000) then raise exception 'bad_data'; end if; end $$;

-- Status for den, der er logget ind
create or replace function public.mp_status() returns jsonb language sql stable security definer set search_path='' as $$
  select coalesce((select jsonb_build_object('family',f.name,'active',f.active,'owner',m.owner,'admin',m.admin,
    'members',(select jsonb_agg(u.email order by m2.owner desc,u.email) from public.mp_members m2 join auth.users u on u.id=m2.user_id where m2.family=f.id))
    from public.mp_members m join public.mp_families f on f.id=m.family where m.user_id=auth.uid()),'{}'::jsonb) $$;

-- Alle kan oprette en familie, så længe administrator har åbent for det
create or replace function public.mp_open() returns boolean language sql stable security definer set search_path='' as $$ select open from public.mp_settings $$;
create or replace function public.mp_create(p_name text,p_consent boolean) returns void language plpgsql security definer set search_path='' as $$
declare f uuid; begin
  if auth.uid() is null then raise exception 'no_user'; end if;
  if p_consent is not true then raise exception 'no_consent'; end if;
  if not public.mp_open() then raise exception 'closed'; end if;
  if exists(select 1 from public.mp_members where user_id=auth.uid()) then raise exception 'has_family'; end if;
  insert into public.mp_families(name) values(left(coalesce(nullif(trim(p_name),''),'Familie'),60)) returning id into f;
  insert into public.mp_members(user_id,family,owner) values(auth.uid(),f,true); end $$;

-- Invitationer
create or replace function public.mp_invite_check(p_code text) returns jsonb language sql stable security definer set search_path='' as $$
  select coalesce((select jsonb_build_object('ok',true,'join',i.family is not null,'name',coalesce(f.name,i.label))
    from public.mp_invites i left join public.mp_families f on f.id=i.family
    where i.code=priv.clean(p_code) and i.used_at is null and i.expires_at>now()),'{"ok":false}'::jsonb) $$;
create or replace function public.mp_redeem(p_code text,p_name text,p_consent boolean) returns void language plpgsql security definer set search_path='' as $$
declare i public.mp_invites; f uuid; begin
  if auth.uid() is null then raise exception 'no_user'; end if;
  if p_consent is not true then raise exception 'no_consent'; end if;
  if exists(select 1 from public.mp_members where user_id=auth.uid()) then
    -- Startkoden kan også bruges af en, der allerede har en familie
    update public.mp_invites set used_at=now() where code=priv.clean(p_code) and makes_admin and used_at is null and expires_at>now();
    if not found then raise exception 'has_family'; end if;
    update public.mp_members set admin=true where user_id=auth.uid(); return;
  end if;
  update public.mp_invites set used_at=now() where code=priv.clean(p_code) and used_at is null and expires_at>now() returning * into i;
  if not found then raise exception 'bad_code'; end if;
  f:=i.family;
  if f is null then insert into public.mp_families(name,label) values(left(coalesce(nullif(trim(p_name),''),nullif(i.label,''),'Familie'),60),i.label) returning id into f; end if;
  insert into public.mp_members(user_id,family,owner,admin) values(auth.uid(),f,i.family is null,i.makes_admin); end $$;
-- En familie kan invitere flere voksne til samme plan
create or replace function public.mp_family_invite() returns text language plpgsql security definer set search_path='' as $$
declare f uuid:=priv.fam(); c text:=priv.code(12); begin
  if (select count(*) from public.mp_members where family=f)>=8 then raise exception 'full'; end if;
  delete from public.mp_invites where family=f and used_at is null;
  insert into public.mp_invites(code,family,created_by,expires_at) values(c,f,auth.uid(),now()+interval '7 days'); return c; end $$;

-- Familiens data. Slettede dokumenter får data=null, så de andre telefoner får besked.
create or replace function public.mp_changes(p_since timestamptz default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare f uuid:=priv.fam(); begin
  update public.mp_families set last_seen=now() where id=f and (last_seen is null or last_seen<now()-interval '10 minutes');
  return jsonb_build_object('now',now(),'docs',coalesce((select jsonb_agg(jsonb_build_array(col,id,data,rev)) from public.mp_docs
    where family=f and case when p_since is null then data is not null and (col<>'days' or id>=to_char(now()-interval '35 days','YYYY-MM-DD')) else updated_at>p_since-interval '15 seconds' end),'[]'::jsonb)); end $$;
create or replace function public.mp_set(p_col text,p_id text,p_data jsonb) returns bigint language plpgsql security definer set search_path='' as $$
declare f uuid:=priv.fam(); r bigint; begin
  perform priv.check_doc(p_col,p_id,p_data);
  if p_data is not null and (select count(*) from public.mp_docs where family=f)>=20000 then raise exception 'full'; end if;
  insert into public.mp_docs(family,col,id,data,rev,updated_at) values(f,p_col,p_id,p_data,nextval('public.mp_rev'),clock_timestamp())
    on conflict(family,col,id) do update set data=excluded.data,rev=excluded.rev,updated_at=excluded.updated_at returning rev into r;
  return r; end $$;
create or replace function public.mp_merge(p_col text,p_id text,p_data jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare f uuid:=priv.fam(); d jsonb; r bigint; begin
  perform priv.check_doc(p_col,p_id,p_data);
  select data into d from public.mp_docs where family=f and col=p_col and id=p_id for update;
  if d is null then raise exception 'not_found'; end if;
  d:=priv.merge(d,p_data);perform priv.check_doc(p_col,p_id,d);
  update public.mp_docs set data=d,rev=nextval('public.mp_rev'),updated_at=clock_timestamp() where family=f and col=p_col and id=p_id returning rev into r;
  return jsonb_build_object('rev',r,'data',d); end $$;
create or replace function public.mp_file_put(p_data text) returns uuid language plpgsql security definer set search_path='' as $$
declare f uuid:=priv.fam(); i uuid; begin
  if p_data is null or p_data!~'^data:image/(jpeg|png|webp);base64,' or length(p_data)>900000 then raise exception 'bad_data'; end if;
  if (select count(*) from public.mp_files where family=f)>=150 then raise exception 'full'; end if;
  insert into public.mp_files(family,data) values(f,p_data) returning id into i; return i; end $$;
create or replace function public.mp_file_get(p_id uuid) returns text language sql stable security definer set search_path='' as $$
  select data from public.mp_files where id=p_id and family=priv.fam() $$;
create or replace function public.mp_file_del(p_id uuid) returns void language sql security definer set search_path='' as $$
  delete from public.mp_files where id=p_id and family=priv.fam() $$;

-- Sletning. Den, der oprettede familien, sletter alt for alle. Andre sletter kun deres eget login.
create or replace function public.mp_delete_me() returns void language plpgsql security definer set search_path='' as $$
declare m public.mp_members; u uuid[]; begin
  select * into m from public.mp_members where user_id=auth.uid();
  if m.admin and (select count(*) from public.mp_members where admin)<2 then raise exception 'last_admin'; end if;
  u:=array[auth.uid()];
  if m.owner then select array_agg(user_id) into u from public.mp_members where family=m.family; delete from public.mp_families where id=m.family; end if;
  delete from auth.users where id=any(u); end $$;

-- Administration. Viser aldrig familiernes madplaner, vægt eller helbred.
create or replace function public.mp_admin() returns jsonb language plpgsql stable security definer set search_path='' as $$
begin perform priv.need_admin();
  return jsonb_build_object('open',public.mp_open(),
   'families',(select coalesce(jsonb_agg(jsonb_build_object('id',f.id,'name',f.name,'label',f.label,'active',f.active,'created',f.created_at,'seen',f.last_seen,
      'members',(select coalesce(jsonb_agg(u.email order by m.owner desc,u.email),'[]') from public.mp_members m join auth.users u on u.id=m.user_id where m.family=f.id)) order by f.created_at desc),'[]') from public.mp_families f),
   'invites',(select coalesce(jsonb_agg(jsonb_build_object('code',code,'label',label,'created',created_at,'expires',expires_at) order by created_at desc),'[]') from public.mp_invites where used_at is null and family is null and not makes_admin and expires_at>now())); end $$;
create or replace function public.mp_admin_invite(p_labels text[]) returns jsonb language plpgsql security definer set search_path='' as $$
declare l text; c text; o jsonb:='[]'; begin perform priv.need_admin();
  if coalesce(array_length(p_labels,1),0) not between 1 and 100 then raise exception 'bad_data'; end if;
  foreach l in array p_labels loop c:=priv.code(12);
    insert into public.mp_invites(code,label,created_by,expires_at) values(c,left(trim(coalesce(l,'')),60),auth.uid(),now()+interval '30 days');
    o:=o||jsonb_build_object('code',c,'label',left(trim(coalesce(l,'')),60)); end loop; return o; end $$;
create or replace function public.mp_admin_open(p_on boolean) returns void language plpgsql security definer set search_path='' as $$
begin perform priv.need_admin(); update public.mp_settings set open=p_on where one; end $$;
create or replace function public.mp_admin_uninvite(p_code text) returns void language plpgsql security definer set search_path='' as $$
begin perform priv.need_admin(); delete from public.mp_invites where code=priv.clean(p_code) and used_at is null; end $$;
create or replace function public.mp_admin_active(p_family uuid,p_on boolean) returns void language plpgsql security definer set search_path='' as $$
begin perform priv.need_admin();
  if not p_on and exists(select 1 from public.mp_members where family=p_family and user_id=auth.uid()) then raise exception 'own_family'; end if;
  update public.mp_families set active=p_on where id=p_family; end $$;
-- Glemt adgangskode: administrator laver en kode, der virker i 24 timer. Kun et aftryk af koden gemmes.
create or replace function public.mp_admin_reset(p_email text) returns text language plpgsql security definer set search_path='' as $$
declare u uuid; c text:=priv.code(12); begin perform priv.need_admin();
  select m.user_id into u from auth.users x join public.mp_members m on m.user_id=x.id where lower(x.email)=lower(trim(p_email));
  if u is null then raise exception 'not_found'; end if;
  insert into public.mp_resets values(u,encode(extensions.digest(c,'sha256'),'hex'),now()+interval '24 hours',0)
    on conflict(user_id) do update set hash=excluded.hash,expires_at=excluded.expires_at,tries=0; return c; end $$;
create or replace function public.mp_reset(p_email text,p_code text,p_password text) returns boolean language plpgsql security definer set search_path='' as $$
declare r public.mp_resets; begin
  if length(coalesce(p_password,''))<8 or length(p_password)>72 then raise exception 'weak_password'; end if;
  select x.* into r from public.mp_resets x join auth.users u on u.id=x.user_id where lower(u.email)=lower(trim(p_email)) for update of x;
  if r.user_id is null or r.expires_at<now() or r.tries>=10 then return false; end if;
  if r.hash<>encode(extensions.digest(priv.clean(p_code),'sha256'),'hex') then update public.mp_resets set tries=tries+1 where user_id=r.user_id; return false; end if;
  update auth.users set encrypted_password=extensions.crypt(p_password,extensions.gen_salt('bf',10)),updated_at=now() where id=r.user_id;
  delete from auth.sessions where user_id=r.user_id;
  delete from public.mp_resets where user_id=r.user_id; return true; end $$;

-- Hvem må kalde hvad
do $$ declare p record; begin
  for p in select oid::regprocedure s,proname n from pg_proc where pronamespace='public'::regnamespace and proname like 'mp\_%' loop
    execute format('revoke all on function %s from public,anon,authenticated',p.s);
    execute format('grant execute on function %s to authenticated',p.s);
    if p.n in('mp_invite_check','mp_reset','mp_open') then execute format('grant execute on function %s to anon',p.s); end if;
  end loop;
  for p in select oid::regprocedure s from pg_proc where pronamespace='priv'::regnamespace loop execute format('revoke all on function %s from public',p.s); end loop; end $$;

-- Din startkode. Den laves kun, så længe der ikke er en administrator.
delete from public.mp_invites where makes_admin and used_at is null;
insert into public.mp_invites(code,label,makes_admin,expires_at) select priv.code(12),'',true,now()+interval '7 days' where not exists(select 1 from public.mp_members where admin);
notify pgrst,'reload schema';
select coalesce((select 'Din startkode: '||substr(code,1,4)||'-'||substr(code,5,4)||'-'||substr(code,9,4) from public.mp_invites where makes_admin and used_at is null),'Alt er sat op. Der er allerede en administrator.') as resultat;
