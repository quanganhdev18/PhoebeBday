const fs=require('node:fs')
const read=file=>fs.readFileSync(file,'utf8')
const audio=fs.readFileSync('music/The show.mp3')
const hash=require('node:crypto').createHash('sha256').update(audio).digest('hex').slice(0,12)
const track='track-'+hash+'.mp3'
const html=read('index.html').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>').replace(/<script src="(.*?)"><\/script>/g,(_,f)=>'<script>'+read(f)+'</script>')
fs.writeFileSync('Phoebe-2026.html',html.replace('music/The%20show.mp3','data:audio/mpeg;base64,'+audio.toString('base64')))
fs.mkdirSync('deploy',{recursive:true})
fs.writeFileSync('deploy/index.html',html.replace('music/The%20show.mp3',track))
fs.writeFileSync('deploy/'+track,audio)
fs.writeFileSync('deploy/_headers','/\n  Cache-Control: no-cache\n/index.html\n  Cache-Control: no-cache\n/'+track+'\n  Cache-Control: public, max-age=31536000, immutable\n')
require('node:child_process').execFileSync('python',['-c',`from zipfile import ZipFile,ZIP_DEFLATED
with ZipFile("Phoebe-Deploy.zip","w",ZIP_DEFLATED) as z:
 for f in ["index.html","_headers","${track}"]: z.write("deploy/"+f,f)
with ZipFile("Phoebe-Deploy.zip") as z: assert z.testzip() is None`])
