const express = require("express");
require("dotenv").config();
const path = require("path");
const app = express();
const PORT = Number(process.env.PORT || 3000);
const KEY = process.env.BINDERBYTE_API_KEY || "";
const CONCURRENCY = Math.max(1, Math.min(10, Number(process.env.CONCURRENCY || 5)));
app.use(express.json({limit:"2mb"}));
app.use(express.static(path.join(__dirname,"public")));
app.get("/api/health",(_,res)=>res.json({ok:true,apiKeyConfigured:Boolean(KEY),concurrency:CONCURRENCY}));
app.get("/api/quota",async(_,res)=>{
  if(!KEY) return res.status(503).json({error:"BinderByte API Key belum dipasang di server"});
  try {
    const u=new URL("https://api.binderbyte.com/v1/checkQuota"); u.searchParams.set("api_key",KEY);
    const r=await fetch(u,{signal:AbortSignal.timeout(20000)}); res.status(r.status).json(await r.json());
  } catch(e) { res.status(502).json({error:"Gagal cek kuota: "+e.message}); }
});
app.post("/api/track",async(req,res)=>{
  if(!KEY) return res.status(503).json({error:"BinderByte API Key belum dipasang di server"});
  const awb=String(req.body?.awb||"").trim(), courier=String(req.body?.courier||"").trim().toLowerCase();
  if(!awb || awb.length>100 || !["jnt","gtl","jnt_cargo"].includes(courier)) return res.status(400).json({error:"Resi atau kurir tidak valid"});
  try {
    const u=new URL("https://api.binderbyte.com/v1/track");
    for(const [k,v] of Object.entries({api_key:KEY,courier,awb})) u.searchParams.set(k,v);
    const r=await fetch(u,{signal:AbortSignal.timeout(30000)}); res.status(r.status).json(await r.json());
  } catch(e) { res.status(502).json({error:"Tracking gagal/timeout: "+e.message}); }
});
app.listen(PORT,()=>console.log("OmeiroX Batch Resi listening on "+PORT));