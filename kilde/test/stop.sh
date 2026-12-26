#!/bin/bash
R=/tmp/mpdb; for p in auth pr; do [ -f $R/$p.pid ] && kill $(cat $R/$p.pid) 2>/dev/null; done; su postgres -c "/usr/lib/postgresql/16/bin/pg_ctl -D $R/d -m immediate stop" >/dev/null 2>&1; true
