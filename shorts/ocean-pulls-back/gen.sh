#!/bin/bash
cd /home/user/Turab; . ~/.config/elevenlabsofficial/env
SP=/tmp/claude-0/-home-user-Turab/9001d7c8-2026-5093-a75f-00778a990f65/scratchpad/oc
n=$1; who=$2; txt=$3; out=$SP/vo/v$(printf %02d $n).mp3
[ -s $out ] && exit 0
case $who in
 N) args="--voice EL:fIGaHjfrR8KmMy0vGEVJ --engine el --speed 1.10";;
 GRANDPA) args="--voice EL:0dPqNXnhg2bmxQv1WKDp --engine elpro --stability 0.4 --style 0.5";;
 MILO) args="--voice EL:fBD19tfE58bkETeiwUoC --engine elpro --stability 0.3 --style 0.7";;
 MOM) args="--voice EL:eaNNqnkhfRYVtX7U7VLj --engine elpro --stability 0.3 --style 0.6";;
esac
for try in 1 2 3 4 5 6; do
  python3 tools/elevenlabsofficial/cli.py tts $args --text "$txt" --async --yes --out $out > $SP/vo/log$n.txt 2>&1 && [ -s $out ] && exit 0
  sleep $((try*8))
done
echo FAIL $n
