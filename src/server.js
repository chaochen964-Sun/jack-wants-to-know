import { json, initCore, getState, setState } from "./core.js";
import { marketsApi, tickMarkets, tickCompanyNews } from "./markets.js";
import { reportsApi, tickReports } from "./reports.js";
const reads = {
  markets: /^(watchlist|watch-eod|company-news|stock\/[A-Z0-9.^=-]{1,24})$/i,
  reports: /^(home|section|archive|detail|updates)$/,
};
const writes = {
  markets: /^(watchlist|refresh|watch-eod|eod-refresh|company-news|filings)$/,
  reports: /^(refresh|favorite)$/,
};
const owner = "portable";
export async function refreshPublicSources(env) {
  await initCore(env.DB);
  return Promise.allSettled([tickReports(env),tickMarkets(env,owner),tickCompanyNews(env,owner)]);
}
export async function handle(req, env, asset) {
  const u = new URL(req.url), p = u.pathname, get = req.method === "GET", post = req.method === "POST";
  try {
    if (!p.startsWith("/api/")) {
      if (!get && req.method!=="HEAD") return json({error:"不支持此方法。"},405);
      return await asset(p==="/" ? "/index.html" : p) || new Response("未找到页面",{status:404});
    }
    if (!get && !post) return json({error:"不支持此方法。"},405);
    if (post && (req.headers.get("origin")!==u.origin || !req.headers.get("content-type")?.includes("application/json")))
      return json({error:"请求来源无效。"},403);
    await initCore(env.DB);
    if (get && p === "/api/session") return json({signedIn:true,local:true});
    const key = /^\/api\/state\/(academy|bookmarks)$/.exec(p)?.[1];
    if (key) {
      if (post) await setState(env.DB,owner,key,(await req.json()).value ?? null);
      return json({value:await getState(env.DB,owner,key)});
    }
    const route = /^\/api\/(markets|reports)\/(.+)$/.exec(p);
    if (route && (get ? reads : writes)[route[1]].test(route[2])) {
      const result = await (route[1]==="markets" ? marketsApi : reportsApi)(req,env,p,owner);
      if (get && route[1]==="reports" && route[2]==="section" && ["property","business"].includes(u.searchParams.get("section")) && result?.ok) {
        const data=await result.json();
        data.entries.push(...env.listings.filter(x=>x.section===u.searchParams.get("section")));
        return json(data);
      }
      if (result) return result;
    }
    return json({error:"此功能未在公开开发版中启用。"},404);
  } catch(err) {
    return json({error:err instanceof SyntaxError ? "提交格式有误。" : "暂时无法获取资料。"},err instanceof SyntaxError ? 400 : 500);
  }
}
