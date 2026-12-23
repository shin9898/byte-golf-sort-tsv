let f=require('fs'),i=f.readdirSync('/input')[0],k=s=>s.split('\t')[1].replace(/\d+/g,d=>d.padStart(99,0))
f.writeFileSync('/output/'+i.slice(0,-2)+'out',(f.readFileSync('/input/'+i)+'').match(/.+/g).sort((a,b)=>(a=k(a))<(b=k(b))?-1:a>b).join('\n')+'\n')
