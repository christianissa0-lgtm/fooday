#!/bin/bash
# Starter Postgres, Supabase Auth og PostgREST lokalt. $1 = mappe med pr/postgrest og au/auth
set -e; B=$1; P=/usr/lib/postgresql/16/bin; R=/tmp/mpdb; H="$(cd "$(dirname "$0")/.."&&pwd)"
rm -rf $R; mkdir -p $R; chown postgres $R
su postgres -c "$P/initdb -D $R/d -A trust >/dev/null && $P/pg_ctl -D $R/d -o '-p 5499 -k $R' -l $R/log -w start >/dev/null"
Q="psql -v ON_ERROR_STOP=1 -q -h $R -p 5499 -U postgres"
$Q <<S
create role anon nologin;create role authenticated nologin;create role service_role nologin bypassrls;
create role authenticator login noinherit;grant anon,authenticated,service_role to authenticator;
create role supabase_auth_admin login createrole;create schema auth authorization supabase_auth_admin;alter role supabase_auth_admin set search_path=auth;
create role ejer login createrole bypassrls;grant create on database postgres to ejer;grant usage,create on schema public to ejer;create schema extensions authorization ejer;create extension pgcrypto schema extensions;
grant usage on schema extensions to public;grant usage on schema public to anon,authenticated;
alter default privileges for role ejer in schema public grant all on tables to anon,authenticated;alter default privileges for role ejer in schema public grant all on functions to anon,authenticated;
S
SEC=super-hemmelig-kun-til-lokal-test-0123456789
cd $B/au
export GOTRUE_DB_DRIVER=postgres DATABASE_URL="postgres://supabase_auth_admin@127.0.0.1:5499/postgres" GOTRUE_JWT_SECRET=$SEC GOTRUE_JWT_EXP=3600 GOTRUE_JWT_AUD=authenticated GOTRUE_JWT_DEFAULT_GROUP_NAME=authenticated GOTRUE_SITE_URL=http://localhost:8099 API_EXTERNAL_URL=http://localhost:9999 GOTRUE_API_HOST=127.0.0.1 PORT=9999 GOTRUE_MAILER_AUTOCONFIRM=true GOTRUE_EXTERNAL_EMAIL_ENABLED=true GOTRUE_DISABLE_SIGNUP=false GOTRUE_LOG_LEVEL=warn GOTRUE_PASSWORD_MIN_LENGTH=8 GOTRUE_SMTP_HOST=127.0.0.1 GOTRUE_SMTP_PORT=2525 GOTRUE_SMTP_ADMIN_EMAIL=fooday@example.com GOTRUE_SMTP_MAX_FREQUENCY=1s GOTRUE_MAILER_URLPATHS_RECOVERY=/verify GOTRUE_RATE_LIMIT_HEADER=
./auth migrate >$R/mig 2>&1 || { tail -5 $R/mig; exit 1; }
nohup ./auth serve >$R/auth.log 2>&1 & echo $! >$R/auth.pid
$Q <<S
create or replace function auth.uid() returns uuid language sql stable as \$\$ select nullif(current_setting('request.jwt.claims',true)::jsonb->>'sub','')::uuid \$\$;
grant usage on schema auth to anon,authenticated,ejer;grant select,insert,update,delete,references on all tables in schema auth to ejer;
S
psql -v ON_ERROR_STOP=1 -q -h $R -p 5499 -U ejer postgres -f "$H/supabase/opsaetning.sql" | tee $R/kode
cat >$R/pr.conf <<S
db-uri="postgres://authenticator@127.0.0.1:5499/postgres"
db-schemas="public"
db-anon-role="anon"
jwt-secret="$SEC"
server-port=3999
server-host="127.0.0.1"
S
nohup $B/pr/postgrest $R/pr.conf >$R/pr.log 2>&1 & echo $! >$R/pr.pid
sleep 2; curl -s -o /dev/null -w 'auth %{http_code} ' http://127.0.0.1:9999/health; curl -s -o /dev/null -w 'rest %{http_code}\n' -XPOST -H 'content-type: application/json' -d '{"p_code":"x"}' http://127.0.0.1:3999/rpc/mp_invite_check
