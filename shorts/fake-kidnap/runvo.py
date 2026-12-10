import subprocess, concurrent.futures as cf
L=[l.split('|',1) for l in open('script.txt').read().strip().split('\n')]
def g(i): w,t=L[i]; return subprocess.run(['bash','gen.sh',str(i+1),w,t],capture_output=True,text=True).stdout.strip()
with cf.ThreadPoolExecutor(3) as ex: print([r for r in ex.map(g,range(len(L))) if r])
