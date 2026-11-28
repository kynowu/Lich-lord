import base64,os
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'
t=open(D+'src/template.html').read()
fd=D+'node_modules/@fontsource/'
def ff(fam,path,w):
    b=base64.b64encode(open(fd+path,'rb').read()).decode()
    return "@font-face{font-family:'%s';font-style:normal;font-weight:%s;font-display:block;src:url(data:font/woff2;base64,%s) format('woff2')}"%(fam,w,b)
css=ff('Jersey 10','jersey-10/files/jersey-10-latin-400-normal.woff2',400)+''.join(ff('Pixelify Sans','pixelify-sans/files/pixelify-sans-latin-%d-normal.woff2'%w,w) for w in (400,500,600,700))
js='\n'.join(open(D+'src/'+f).read() for f in ['sprites.js','data.js','icons.js','state.js','engine.js','ui.js','main.js'])
t=t.replace('/*FONTS*/',css).replace('/*SCRIPTS*/',js)
os.makedirs(D+'www',exist_ok=True)
open(D+'www/index.html','w').write(t)
print('built',len(t)//1024,'KB')
