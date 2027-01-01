#!/bin/bash
set -eu
umask 077
file="$HOME/.journal-demo-password"
if [ ! -s "$file" ]; then
  node -p "require('node:crypto').randomBytes(15).toString('hex')" > "$file"
fi
OP_PASSWORD=$(cat "$file")
CHEM_PASSWORD=$(node -p "require('node:crypto').randomBytes(20).toString('hex')")
export OP_PASSWORD CHEM_PASSWORD
nohup node server.mjs > "$HOME/.journal-demo.log" 2>&1 </dev/null &
