# usage: sheet.sh out.jpg idx...   (renders mids for those shot indexes, 2 parallel)
cd $(dirname $0); OUT=$1; shift; IDX="$*"
L=$(python3 -c "f=open('mids.txt').read().split(','); print(','.join(f[int(i)] for i in '$IDX'.split()))")
N=$(echo $L | tr ',' '\n' | wc -l); H=$(( (N+1)/2 ))
A=$(echo $L | cut -d, -f1-$H); B=$(echo $L | cut -d, -f$((H+1))-)
node render.mjs st1 $A 1 0.9 > s1.log 2>&1 & P1=$!
[ -n "$B" ] && node render.mjs st1 $B 1 0.9 > s2.log 2>&1
wait $P1
python3 tile.py $OUT $IDX
