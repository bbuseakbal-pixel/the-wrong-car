import json,sys,subprocess
S=json.load(open('shots.json'))
B='https://d8j0ntlcm91z4.cloudfront.net/user_3FIZnDmVSAoEReN6lsWpHvKhFd6/'
for a in sys.argv[1:]:
    i,f=a.split(':'); 
    n=S[int(i)]["id"] if int(i)<len(S) else "s1d"; subprocess.run(["curl","-s","-o",f"shots/{n}.png",B+f])
