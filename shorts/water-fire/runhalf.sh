#!/bin/bash
# render frames $1..$2 in chunks of 200, retrying crashed chunks
cd "$(dirname "$0")"
a=$1; b=$2
while [ $a -le $b ]; do e=$((a+199)); [ $e -gt $b ] && e=$b
  for try in 1 2 3 4 5; do RESUME=1 node render.mjs frames $a-$e 1 0.95 >> r_$1.log 2>&1 && break; sleep 3; done
  a=$((e+1)); done
echo HALFDONE $1 >> r_$1.log
