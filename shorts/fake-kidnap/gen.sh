#!/bin/bash
# gen.sh N WHO TEXT
cd /home/user/Turab; . ~/.config/elevenlabsofficial/env
SP=/tmp/claude-0/-home-user-Turab/9001d7c8-2026-5093-a75f-00778a990f65/scratchpad/fk
n=$1; who=$2; txt=$3; out=$SP/vo/v$(printf %02d $n).mp3
[ -s $out ] && exit 0
case $who in
 N) args="--voice EL:fIGaHjfrR8KmMy0vGEVJ --engine el --speed 1.10";;
 MARK) args="--voice EL:d7KZ4gJXiEWKJV0PMsGG --engine elpro --stability 0.4 --style 0.5";;
 CLAIRE) args="--voice EL:eaNNqnkhfRYVtX7U7VLj --engine elpro --stability 0.25 --style 0.75";;
 KID) args="--voice EL:RsWhJadjwfxA0DsrtYJe --engine elpro --stability 0.35 --style 0.6";;
 DEREK) args="--voice EL:INDKfphIpZiLCUiXae4o --engine elpro --stability 0.3 --style 0.6";;
 DET) args="--voice EL:8qCjF8aJaahOTwhoFPFz --engine elpro --stability 0.35 --style 0.5";;
esac
for try in 1 2 3 4 5 6; do
  python3 tools/elevenlabsofficial/cli.py tts $args --text "$txt" --async --yes --out $out > $SP/vo/log$n.txt 2>&1 && [ -s $out ] && exit 0
  sleep $((try*8))
done
echo FAIL $n
