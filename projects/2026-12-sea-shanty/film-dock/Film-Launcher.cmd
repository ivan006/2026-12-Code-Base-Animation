@echo off
setlocal DisableDelayedExpansion
title Cartoon Cast Studio
for %%D in ("%~dp0.") do set "film=%%~fD"
where node >nul 2>&1 || goto fail
for %%F in ("%film%\film.js" "%film%\film.json") do if not exist "%%~F" (
 echo Place this launcher alongside film.js and film.json. Missing "%%~F"
 goto fail
)
set "root=%film%"
:search
set "studio=%root%\tools\cartoon-cast-studio\tools\studio.mjs"
if exist "%studio%" goto found
for %%D in ("%root%\..") do set "parent=%%~fD"
if /i "%parent%"=="%root%" goto fallback
set "root=%parent%"
goto search
:fallback
set "root=%USERPROFILE%\Documents\Github\2026-12-Code-Base-Animation"
set "studio=%root%\tools\cartoon-cast-studio\tools\studio.mjs"
if not exist "%studio%" (
 echo Cannot find Cartoon Cast Studio. Check the repository tools folder.
 goto fail
)
:found
if exist "%root%\tools\ffmpeg\ffmpeg.exe" set "FFMPEG=%root%\tools\ffmpeg\ffmpeg.exe"
echo Film: "%film%"
set "launcher=%~f0"
echo Starting render monitor...
node -e "const s=require('fs').readFileSync(process.env.launcher,'utf8');eval(s.slice(s.lastIndexOf('// NODE START')+13))"
if errorlevel 1 goto fail
pause
exit /b 0
:fail
echo Render failed. Check the message above and make sure Node.js is available.
pause
exit /b 1
// NODE START
const fs=require('fs'),path=require('path'),{spawn}=require('child_process');
async function main(){
const {film,studio}=process.env, file=n=>path.join(film,n);
const cfg=JSON.parse(fs.readFileSync(file('film.json'),'utf8').replace(/^\uFEFF/,''));
const fps=Number(cfg.fps??60),duration=Number(cfg.duration);
if(!(duration>0&&fps>0))throw Error('Check duration and fps in film.json');
const folder=path.dirname(film),tracks=fs.readdirSync(folder,{withFileTypes:true})
 .filter(e=>e.isFile()&&/\.(mp3|wav|m4a|aac|flac|ogg|opus)$/i.test(e.name)).map(e=>e.name);
if(!tracks.length)throw Error('No audio found in '+folder+'. Place the full audio track there.');
const rl=require('readline').createInterface({input:process.stdin,output:process.stdout});
const lines=rl[Symbol.asyncIterator]();
async function pick(prompt,n){
 while(true){
  process.stdout.write(prompt+' (1-'+n+', Q to cancel): ');
  const x=await lines.next(),s=(x.value||'').trim();
  if(x.done||/^q$/i.test(s))process.exit(0);
  if(/^\d+$/.test(s)&&Number(s)>=1&&Number(s)<=n)return Number(s);
  console.log('Please enter a listed number.');
 }
}
let track=tracks.find(x=>/^audio\.mp3$/i.test(x));
if(!track&&tracks.length===1)track=tracks[0];
if(!track){tracks.forEach((n,i)=>console.log((i+1)+'. '+n));track=tracks[(await pick('Choose audio',tracks.length))-1]}
const audio=path.join(folder,track);
const probe=process.env.FFMPEG?path.join(path.dirname(process.env.FFMPEG),'ffprobe.exe'):'ffprobe';
const seconds=Number(require('child_process').execFileSync(probe,['-v','error','-show_entries','format=duration','-of','csv=p=0',audio],{encoding:'utf8'}));
if(!(seconds>0&&Number.isFinite(seconds)))throw Error('Cannot read audio duration.');
const limit=Math.min(seconds,duration);
const count=Math.max(1,Math.ceil((limit-0.5/fps)/10));
const lengthAt=i=>Math.min(10,limit-i*10);
const js=fs.readFileSync(file('film.js'),'utf8');
const ranges=[...js.matchAll(/SCN\.push\(\s*\{\s*a\s*:\s*([\d.]+)\s*,\s*z\s*:\s*([\d.]+)\s*,/g)];
const known=ranges.length>0&&ranges.length===(js.match(/SCN\.push\(/g)||[]).length;
const available=i=>!known||ranges.some(m=>+m[1]<10*i+lengthAt(i)&&+m[2]>10*i);
console.log('Animation and audio use the same timestamps.');
for(let i=0;i<count;i++)console.log('  Part '+(i+1)+'   '+(10*i)+'s - '+Number((10*i+lengthAt(i)).toFixed(3))+'s'+(available(i)?'':' (no animation)'));
let part;
while(!available((part=await pick('Choose part',count))-1))console.log('No animation here yet. Choose another part.');
rl.close();
const offset=(part-1)*10,from=offset,total=Math.round(lengthAt(part-1)*fps),to=from+total/fps;
if(total<1)throw Error('Selected audio is shorter than a frame.');
console.log('Part '+part+' | audio '+offset+'s to '+(offset+total/fps)+'s | animation '+from+'s to '+to+'s');
if(fs.existsSync(file('.frames')))throw Error('A .frames folder already exists. If no render is running, rename it to keep the old frames, then retry.');
const start=Date.now(),out=file('Part-'+String(part).padStart(2,'0')+'-'+new Date().toISOString().replace(/[:.]/g,'-')+'.mp4');
const log=m=>console.log('['+Math.floor((Date.now()-start)/1000)+'s] '+m);
log((cfg.w??1920)+' x '+(cfg.h??1080)+' | '+fps+' fps | '+total+' frames');
log('Output: '+out);
log('Starting renderer. First frame requires browser startup and asset loading.');
const source=fs.readFileSync(studio,'utf8'),marker="'-c:v','libx264'",seek="String(a/f.fps)";
if(!source.includes(marker)||!source.includes(seek))throw Error('Studio encoder changed. Cannot set the audio range.');
const adapted=source.replaceAll('import.meta.url',JSON.stringify(require('url').pathToFileURL(studio).href))
 .replace(seek,seek+",'-t',"+JSON.stringify(String(total/fps)))
 .replace(marker,(fps===15?"'-vf','fps=30',":"")+marker);
if(fps===15)log('15 fps animation -> 30 fps MP4 | '+(2*total)+' output frames | each frame held twice');
const entry=['--input-type=module','-e',adapted,studio];
const p=spawn(process.execPath,[...entry,'render',film,out,'--from',String(from),'--to',String(to),'--audio',audio],{stdio:['ignore','pipe','inherit']});
let last=0,changed=start,encoding=false,size=0,first=0;
require('readline').createInterface({input:p.stdout}).on('line',line=>{
 if(line.includes('all frames drawn')){encoding=true;changed=Date.now()}
 log(line)
});
const timer=setInterval(()=>{
 const now=Date.now();
 try{
 const n=encoding?total:fs.existsSync(file('.frames'))?fs.readdirSync(file('.frames')).filter(x=>/^\d+\.jpg$/i.test(x)).length:0;
 const bytes=fs.existsSync(out)?fs.statSync(out).size:0;
 if(n!==last||bytes!==size){changed=now;last=n;size=bytes}
 if(n&&!first)first=now;
 const idle=Math.floor((now-changed)/1000);
 const eta=n>1&&now>first&&n<total?' | about '+Math.ceil((total-n)*(now-first)/(n-1)/1000)+'s of drawing left':'';
 log((encoding?'Encoding / checking MP4 | '+(bytes/1048576).toFixed(1)+' MB':n+' / '+total+' frames ('+Math.floor(n*100/total)+'%)'+eta)+(idle>=30?' | No visible progress for '+idle+'s':idle>=5?' | unchanged for '+idle+'s':''));
 }catch(e){if(e.code!=='ENOENT')log(e.message)}
},3000);
p.on('error',e=>console.error(e.message));
p.on('close',code=>{
 clearInterval(timer);
 if(code!==0||!fs.existsSync(out)||!fs.statSync(out).size){log('Render stopped. Exit code '+code);process.exitCode=1;return}
 log('Saved '+out);
 if(process.env.FILM_TEST!=='1')spawn('explorer.exe',[out],{detached:true,stdio:'ignore'}).unref()
});

}
main().catch(e=>{console.error(e.message);process.exitCode=1});

