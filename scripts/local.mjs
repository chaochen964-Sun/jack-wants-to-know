import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { openDB } from "./db.mjs";
import { types } from "./assets.mjs";
import { handle, refreshPublicSources } from "../src/server.js";
const root=fileURLToPath(new URL("../",import.meta.url)), dir=path.join(root,".private");
const port=Number(process.env.PORT||4176);
if (!Number.isInteger(port)||port<1024||port>65535) throw Error("端口必须是 1024–65535。");
const address="127.0.0.1:"+port, origin="http://"+address;
process.umask(0o077); fs.mkdirSync(dir,{recursive:true,mode:0o700});
const db=openDB(path.join(dir,"public-development.sqlite"));
const {listings}=JSON.parse(fs.readFileSync(path.join(root,"data","public-listings-handoff.json"),"utf8"));
const env={DB:db,OWNER_KEY:"portable",listings:listings.map((item,i)=>({...item,id:"snapshot-"+i,
  status:"待核实",sourceStale:true,checkedAt:item.previousCheckedAt,manual:true}))};
if (process.argv.includes("--refresh")) {
  console.log(await refreshPublicSources(env));
  db.close();
} else {
  http.createServer(async (incoming,out)=>{
    try {
      if(incoming.headers.host!==address){out.writeHead(403);return out.end();}
      const headers=new Headers(incoming.headers), body=[];
      let size=0;
      for await(const chunk of incoming) {
        size+=chunk.length;
        if(size>128000){out.writeHead(413);return out.end();}
        body.push(chunk);
      }
      const url=new URL(incoming.url,origin);
      if(url.origin!==origin){out.writeHead(403);return out.end();}
      const req=new Request(url,{method:incoming.method,headers,...(!["GET","HEAD"].includes(incoming.method)&&{body:Buffer.concat(body)})});
      const response=await handle(req,env,async (asset)=>{
        if(!/^\/[a-zA-Z0-9_.-]+$/.test(asset))return null;
        const file=path.join(root,"public",asset), type=types[path.extname(asset).slice(1)];
        if(!type||!fs.existsSync(file))return null;
        return new Response(fs.readFileSync(file),{headers:{"Content-Type":type,"X-Content-Type-Options":"nosniff"}});
      });
      out.writeHead(response.status,Object.fromEntries(response.headers));
      out.end(incoming.method==="HEAD"?undefined:Buffer.from(await response.arrayBuffer()));
    } catch {out.writeHead(400);out.end();}
  }).listen(port,"127.0.0.1",()=>console.log("本地开发预览 "+origin));
}
