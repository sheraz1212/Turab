#!/bin/bash
cd /home/user/Turab; . ~/.config/elevenlabsofficial/env
SP=/tmp/claude-0/-home-user-Turab/9001d7c8-2026-5093-a75f-00778a990f65/scratchpad/ship
n=$1; who=$2; txt=$3; out=$SP/vo/v$(printf %02d $n).mp3
[ -s $out ] && exit 0
case $who in
 N) args="--voice EL:fIGaHjfrR8KmMy0vGEVJ --engine el --speed 1.10";;
 MAX) args="--voice EL:VCgLBmBjldJmfphyB8sZ --engine elpro --stability 0.3 --style 0.7";;
 CAPTAIN) args="--voice EL:Hd8mWkf5kvyBZB0S7yXU --engine elpro --stability 0.4 --style 0.5";;
 LOOKOUT) args="--voice EL:uf0ZrRtyyJlbbGIn43uD --engine elpro --stability 0.25 --style 0.8";;
 OFFICER) args="--voice EL:d7KZ4gJXiEWKJV0PMsGG --engine elpro --stability 0.3 --style 0.7";;
esac
for try in 1 2 3 4 5 6; do
  python3 tools/elevenlabsofficial/cli.py tts $args --text "$txt" --async --yes --out $out > $SP/vo/log$n.txt 2>&1 && [ -s $out ] && exit 0
  sleep $((try*8))
done
echo FAIL $n
