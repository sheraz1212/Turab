#!/bin/bash
# gen.sh N WHO TEXT
cd /home/user/Turab; . ~/.config/elevenlabsofficial/env
SP=/tmp/claude-0/-home-user-Turab/9001d7c8-2026-5093-a75f-00778a990f65/scratchpad/mm
n=$1; who=$2; txt=$3; out=$SP/vo/v$(printf %02d $n).mp3
[ -s $out ] && exit 0
case $who in
 N) args="--voice EL:fIGaHjfrR8KmMy0vGEVJ --engine el --speed 1.10";;
 VANESSA) args="--voice ${VANV:-EL:ROkSP7oeR0SRS2aHJXMo} --engine elpro --stability 0.35 --style 0.55";;
 HAROLD) args="--voice EL:Hd8mWkf5kvyBZB0S7yXU --engine elpro --stability 0.35 --style 0.6";;
 SON) args="--voice EL:uf0ZrRtyyJlbbGIn43uD --engine elpro --stability 0.35 --style 0.6";;
 DET) args="--voice EL:IRHApOXLvnW57QJPQH2P --engine elpro --stability 0.4 --style 0.5";;
esac
for try in 1 2 3 4 5 6; do
  python3 tools/elevenlabsofficial/cli.py tts $args --text "$txt" --async --yes --out $out > $SP/vo/log$n.txt 2>&1 && [ -s $out ] && exit 0
  sleep $((try*8))
done
echo FAIL $n
