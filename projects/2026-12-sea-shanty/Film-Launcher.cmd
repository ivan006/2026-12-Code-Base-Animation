@echo off
setlocal DisableDelayedExpansion
title Cartoon Cast Studio
for %%D in ("%~dp0.") do set "film=%%~fD"
where node >nul 2>&1 || goto fail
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
:choosePart
echo.
node -e "const s=require('fs').readFileSync(process.env.launcher,'utf8');eval(s.slice(s.lastIndexOf('// NODE START')+13))"
if %errorlevel% equ 42 (
  "%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -NonInteractive -Command "[System.Media.SystemSounds]::Asterisk.Play(); Start-Sleep -Milliseconds 650"
  goto choosePart
)
if errorlevel 1 goto fail
exit /b 0
:fail
echo Render failed. Check the message above and make sure Node.js is available.
pause
exit /b 1
// NODE START
const fs=require('fs'),path=require('path'),{spawn}=require('child_process');
async function main(){
const {film,studio}=process.env, file=n=>path.join(film,n);
const modular=!fs.existsSync(file('film.json'))&&fs.existsSync(file('src/film.json'));
const sourceFile=name=>file(modular?'src/'+name:name);
const index=file(modular?'build/film.js':'film.js');
const cfg=JSON.parse(fs.readFileSync(sourceFile('film.json'),'utf8').replace(/^\uFEFF/,''));
const fps=Number(cfg.fps??60),duration=Number(cfg.duration);
if(!(duration>0&&fps>0))throw Error('Check duration and fps in film.json');
const folder=film,tracks=fs.readdirSync(folder,{withFileTypes:true})
 .filter(e=>e.isFile()&&/\.(mp3|wav|m4a|aac|flac|ogg|opus)$/i.test(e.name)).map(e=>e.name);
if(!tracks.length)throw Error('No audio found in '+folder+'. Place the full audio track there.');
const rl=require('readline').createInterface({input:process.stdin,output:process.stdout});
const lines=rl[Symbol.asyncIterator]();
async function pick(prompt,n){
 while(true){
  process.stdout.write(prompt+' (1-'+n+', Q to quit): ');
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
const build=()=>{if(!fs.existsSync(sourceFile('build.js')))return;const run=a=>require('child_process').execFileSync(process.execPath,a,{stdio:'inherit'});run([sourceFile('build.js')]);run(['--check',index]);console.log('Animation ready')};
build();
const js=fs.readFileSync(index,'utf8');
const ranges=[...js.matchAll(/SCN\.push\(\s*\{\s*a\s*:\s*([\d.]+)\s*,\s*z\s*:\s*([\d.]+)\s*,/g)];
const known=ranges.length>0&&ranges.length===(js.match(/SCN\.push\(/g)||[]).length;
const available=i=>!known||ranges.some(m=>+m[1]<10*i+lengthAt(i)&&+m[2]>10*i);
console.log('Animation and audio use the same timestamps.');
for(let i=0;i<count;i++)console.log('  Part '+(i+1)+'   '+(10*i)+'s - '+Number((10*i+lengthAt(i)).toFixed(3))+'s'+(available(i)?'':' (no animation)'));
console.log(`  ${count+1}. Merge latest parts`);

let part;
while(true){
 const choice=await pick('Choose option',count+1);

 if(choice===count+1){
  const files=fs.readdirSync(film).sort().reverse();
  const selected=[];

  for(let i=1;i<=count;i++){
   const prefix='Part-'+String(i).padStart(2,'0')+'-720p-';
   const latest=files.find(n=>n.startsWith(prefix)&&n.endsWith('.mp4'));

   if(latest)selected.push(latest);
   else {
     const name=`Blank-Part-${i}.mp4`;
     const [w,h]=[cfg.w??1920,cfg.h??1080];
     const size=[w,h].map(x=>2*Math.round(x*720/Math.min(w,h)/2)).join('x');

     require('child_process').execFileSync(
      process.env.FFMPEG||'ffmpeg',
      ['-hide_banner','-loglevel','error','-stats','-y','-f','lavfi','-i',`color=black:s=${size}:r=${fps===15?30:fps}`,
       '-f','lavfi','-i','anullsrc=r=44100:cl=stereo',
       '-t',String(lengthAt(i-1)),
       '-c:v','libx264','-pix_fmt','yuv420p',
       '-c:a','aac',file(name)],
      {stdio:'inherit'}
     );
     selected.push(name);
    }
  }

  if(selected.length!==count){
   console.log('Render missing parts first.');
   continue;
  }

  const stamp=new Date().toISOString().replace(/[:.]/g,'-');
  const list=file('.merge-'+stamp+'.txt');
  const output=file('Merged-'+stamp+'.mp4');

  fs.writeFileSync(list,selected.map(n=>"file '"+n+"'").join('\n'));

  try {
   const inputs=selected.flatMap(n=>['-i',file(n)]);

   const filters=selected.map((n,i)=>
    `[${i}:v]fps=30,settb=AVTB,setpts=PTS-STARTPTS,setsar=1[v${i}];`+
    `[${i}:a]aresample=48000,aformat=channel_layouts=stereo,asetpts=PTS-STARTPTS[a${i}]`
   ).join(';');

   const streams=selected.map((n,i)=>
    `[v${i}][a${i}]`
   ).join('');

   require('child_process').execFileSync(
    process.env.FFMPEG||'ffmpeg',
    [
     '-hide_banner','-loglevel','error','-stats',
     ...inputs,
     '-filter_complex',
     filters+';'+streams+
      `concat=n=${selected.length}:v=1:a=1[v][a]`,
     '-map','[v]','-map','[a]',
     '-c:v','libx264','-crf','18',
     '-c:a','aac','-b:a','192k',
     output
    ],
    {stdio:'inherit'}
   );

   console.log('Saved '+output);
  }finally{
   fs.unlinkSync(list);
  }

  continue;
 }

 if(available(choice-1)){
  part=choice;
  break;
 }

 console.log('No animation here yet.');
}
const W=Number(cfg.w??1920),H=Number(cfg.h??1080);
const dims=n=>[W,H].map(x=>2*Math.round(x*n/Math.min(W,H)/2));
const quality=720;
const [rw,rh]=dims(quality);
rl.close();
build();
const offset=(part-1)*10,from=offset,total=Math.round(lengthAt(part-1)*fps),to=from+total/fps;
if(total<1)throw Error('Selected audio is shorter than a frame.');
console.log('Part '+part+' | audio '+offset+'s to '+(offset+total/fps)+'s | animation '+from+'s to '+to+'s');
if(fs.existsSync(file('.frames')))throw Error('A .frames folder already exists. If no render is running, rename it to keep the old frames, then retry.');
const start=Date.now(),out=file('Part-'+String(part).padStart(2,'0')+'-'+quality+'p-'+new Date().toISOString().replace(/[:.]/g,'-')+'.mp4');
const log=m=>console.log('['+Math.floor((Date.now()-start)/1000)+'s] '+m);
log(rw+' x '+rh+' | '+fps+' fps | '+total+' frames');
log('Output: '+out);
log('Starting renderer. First frame requires browser startup and asset loading.');
const source=fs.readFileSync(studio,'utf8'),marker="'-c:v','libx264'",seek="String(a/f.fps)";
if(!source.includes(marker)||!source.includes(seek))throw Error('Studio encoder changed. Cannot set the audio range.');
// Keep the artwork's coordinate system. Resize the browser drawing layers,
// WebGL buffer and viewport before drawing, without editing Studio on disk.
function resized(u,p,rw,rh){
 const name=u.slice('/skill/engine/'.length);
 if(!u.startsWith('/skill/engine/')||!['gl.js','move.js','extra.js','text.js'].includes(name))return;
 let src=fs.readFileSync(p,'utf8');
 const base='setTransform(OUT_W/W,0,0,OUT_H/H,0,0)';
 if(name==='gl.js'){
  src='const OUT_W='+rw+',OUT_H='+rh+';Object.assign(document.getElementById("c"),{width:OUT_W,height:OUT_H});\n'+src
    .replace('RGBA16F,W,H','RGBA16F,OUT_W,OUT_H')
    .replace('c.width=W;c.height=H','c.width=OUT_W;c.height=OUT_H')
    .replace('viewport(0,0,W,H)','viewport(0,0,OUT_W,OUT_H)')
    .replace('clean(x);x.save()','clean(x);x.'+base+';x.save()')
    .replace('clearRect(0,0,W,H)','clearRect(0,0,OUT_W,OUT_H)');
 }else{
  src=src.split('\n').map(line=>{
   if(name==='move.js'&&!line.includes('const vg=')&&!line.includes('const G0=LG'))return line;
   if(name==='extra.js'&&line.includes('const grab='))return line;
   return line.replaceAll('setTransform(1,0,0,1,0,0)',base)
  }).join('\n');
 }
 return src;
}
const pipe='fs.createReadStream(p).pipe(o)';
if(!source.includes(pipe))throw Error('Studio changed. Cannot select render size.');
const serveLayer='const layer=('+resized.toString()+')(u,p,'+rw+','+rh+');if(layer!==undefined)return o.end(layer);'+pipe;
const adapted=source.replace(pipe,()=>rw===W&&rh===H?pipe:serveLayer).replaceAll('import.meta.url',JSON.stringify(require('url').pathToFileURL(studio).href)) .replace(seek,seek+",'-t',"+JSON.stringify(String(total/fps)))
 .replace(marker,(fps===15?"'-vf','fps=30',":"")+marker);
if(fps===15)log('15 fps animation -> 30 fps MP4 | '+(2*total)+' output frames | each frame held twice');
const monitored=adapted.replace('done++}',"done++;console.log('DRAWN='+done)}")
 .replace(marker,"'-progress','pipe:1','-nostats',"+marker);
if(!monitored.includes('DRAWN='))throw Error('Studio frame counter changed.');
const entry=['--input-type=module','-e',monitored,studio];
const p=spawn(process.execPath,[...entry,'render',film,out,'--from',String(from),'--to',String(to),'--audio',audio],{stdio:['ignore','pipe','inherit']});
const clock=ms=>{
 const s=Math.max(0,Math.round(ms/1000)),pad=x=>String(x).padStart(2,'0');
 return (s>=3600?Math.floor(s/3600)+':':'')+pad(Math.floor(s/60)%60)+':'+pad(s%60)
};
const screen=process.stdout,interactive=!!screen.isTTY;
let stage='Drawing',n=0,encoded=0,changed=start,first=0,firstCount=0,encodeStart=0,previous='',lastLine='';
const outputFrames=fps===15?total*2:total;
function clear(){if(interactive&&lastLine){screen.cursorTo(0);screen.moveCursor(0,-3);screen.clearScreenDown()}lastLine=''}
function note(msg){clear();console.log(msg)}
function show(finished=false){
 const now=Date.now(),elapsed=now-start;
 const ratio=finished?1:stage==='Checking'?.99:stage==='Encoding'?.9+.08*encoded/outputFrames:.9*n/total;
 const pct=Math.min(finished?100:99,Math.floor(100*ratio));
 const width=Math.max(8,Math.min(26,(screen.columns||90)-63)),fill=Math.floor(width*pct/100);
 const bar='['+'#'.repeat(fill)+'-'.repeat(width-fill)+']';
 const label=finished?'Done':stage==='Drawing'?n+'/'+total+' frames':stage;
 let left=null,status='estimating';
 const overhead=1500+rw*rh*outputFrames/22000;
 if(finished)left=0;
 else if(now-changed>=30000)status='idle '+clock(now-changed);
 else if(stage==='Drawing'&&n>firstCount&&n>=3){
  left=(total-n)*(changed-first)/(n-firstCount)+overhead;
 }else if(stage==='Encoding'){
  left=(encoded?(outputFrames-encoded)*(changed-encodeStart)/encoded:overhead*.8)+overhead*.2;
 }else if(stage==='Checking')status='finishing';
 const rows=[bar+' '+String(pct).padStart(3)+'%  '+label,
  ' Time taken   '+clock(elapsed),
  '~Time left    '+(left===null?status:clock(left)),
  (finished?' Total        ':'~Total        ')+(left===null?status:clock(elapsed+left))];
 const row=rows.map(r=>r.slice(0,Math.max(1,(screen.columns||100)-1))).join('\n');
 if(interactive){clear();lastLine=row;screen.write(row);if(finished)screen.write('\n')}
 else{const key=stage+Math.floor(pct/10);if(key!==previous||finished){console.log(row);previous=key}}
}
require('readline').createInterface({input:p.stdout}).on('line',line=>{
 if(line.startsWith('DRAWN=')){
  n=Math.min(total,Number(line.slice(6)));changed=Date.now();
  if(!first){first=changed;firstCount=n}
 }else if(line.includes('all frames drawn')){
  n=total;stage='Encoding';encodeStart=changed=Date.now();show()
 }else if(line.startsWith('frame=')){
  const value=Math.min(outputFrames,Number(line.slice(6)));
  if(value>encoded){encoded=value;changed=Date.now()}
 }else if(line==='progress=end'){
  stage='Checking';changed=Date.now();show()
 }else if(!/^(?:\w+=|\d+\/\d+ frames,|Cartoon Cast Studio,|no black frames|.*\.mp4  \()/.test(line))note(line);
});
show();
const timer=setInterval(()=>show(),1000);
p.on('error',e=>note(e.message));
p.on('close',code=>{
 clearInterval(timer);
 const elapsed=Date.now()-start;
 if(code!==0||!fs.existsSync(out)||!fs.statSync(out).size){note('Render stopped after '+clock(elapsed)+'. Exit code '+code);process.exitCode=1;return}
 show(true);
 console.log('Total render time: '+clock(elapsed)+' ('+(elapsed/1000).toFixed(1)+' seconds)');
 console.log('Saved '+out);
 process.exitCode=42; // Return to the picker after a successful export.
 if(process.env.FILM_TEST!=='1')spawn('explorer.exe',[out],{detached:true,stdio:'ignore'}).unref()
});
}
main().catch(e=>{console.error(e.message);process.exitCode=1});


