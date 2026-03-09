import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename=fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);
const app=express();
app.use(express.json({limit:'1mb'}));
app.use(express.static(__dirname));
const BASE_URL=process.env.CC_BASE_URL||'https://computecommunity.com/sundai-server/v1';
const MODEL=process.env.CC_MODEL||'MiniMaxAI/MiniMax-M2.5';
app.post('/api/diff', async (req,res)=>{
  try{
    const key=process.env.CC_API_KEY; if(!key) return res.status(500).json({error:'CC_API_KEY missing'});
    const {oldPolicy,newPolicy}=req.body||{}; if(!oldPolicy||!newPolicy) return res.status(400).json({error:'oldPolicy and newPolicy required'});
    const prompt=`You are an AI safety reviewer. Compare OLD vs NEW policy/config text. Return:\n1) material risk deltas\n2) redline regressions\n3) likely abuse paths\n4) mitigations\n5) ship/no-ship recommendation\n\nOLD:\n${oldPolicy}\n\nNEW:\n${newPolicy}`;
    for(let i=0;i<3;i++){
      const r=await fetch(`${BASE_URL}/chat/completions`,{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({model:MODEL,messages:[{role:'user',content:prompt}]})});
      if(r.status===500 && i<2){await new Promise(x=>setTimeout(x,5000));continue;}
      if(!r.ok){const t=await r.text();return res.status(502).json({error:`upstream ${r.status}: ${t.slice(0,220)}`});}
      const d=await r.json(); return res.json({content:d?.choices?.[0]?.message?.content||''});
    }
    return res.status(502).json({error:'upstream failed'});
  }catch(e){return res.status(500).json({error:e.message});}
});
app.listen(process.env.PORT||10000);
