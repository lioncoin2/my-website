// Screenshot window.render(t) frames. Usage:
//   node shoot.js <project_dir/index.html> <out_dir> full
//   node shoot.js <project_dir/index.html> <out_dir> preview 0,1.5,3,6   (contact-sheet times)
// Duration and fps come from window.AD. Requires the preinstalled Playwright.
const {chromium}=require('playwright');
(async()=>{
 const [,,html,outdir,mode,list]=process.argv;
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+require('path').resolve(html)); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(300);
 const {fps,duration}=await p.evaluate(()=>({fps:window.AD.fps||30,duration:window.AD.duration}));
 const times = mode==='preview' ? list.split(',').map(Number) : Array.from({length:Math.round(duration*fps)},(_,i)=>i/fps);
 require('fs').mkdirSync(outdir,{recursive:true});
 for(let i=0;i<times.length;i++){
   // scrollTo: RTL pages can scroll sideways when content overflows; keep the viewport pinned.
   await p.evaluate(t=>{window.scrollTo(0,0);return render(t)},times[i]);
   await p.screenshot({path:`${outdir}/${String(i).padStart(4,'0')}.png`});
 }
 await b.close();
})();
