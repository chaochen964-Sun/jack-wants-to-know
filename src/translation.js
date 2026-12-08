function needsChinese(s) {
  const text = String(s || "").trim();
  const letters = (text.match(/\p{L}/gu) || []).length;
  const han = (text.match(/\p{Script=Han}/gu) || []).length;
  const words = (text.match(/[a-zA-Z]+/g) || []).length;
  return letters > 0 && (han === 0 || words >= 7 && han < words / 2);
}
function baseItem(i) {
  const translated = i.translation === "中文编译" && i.originalTitle && i.title &&
    !needsChinese(i.title) && (!i.originalSummary || (i.summary && !needsChinese(i.summary))) &&
    (!needsChinese(i.originalTitle) || /\p{Script=Han}/u.test(i.title)) &&
    (!needsChinese(i.originalSummary) || /\p{Script=Han}/u.test(i.summary || ""));
  if (translated) return i;
  if (!i.originalTitle) return i.translation === "中文编译" ? {...i,translation:"原文"} : i;
  const {originalTitle,originalSummary,translation, ...rest} = i;
  return {...rest,title:originalTitle,summary:originalSummary || "",translation:"原文"};
}
export function pendingBrief(i) {
  const b = baseItem(i);
  return !i.manual && (needsChinese(b.title) || needsChinese(b.summary));
}
export function displayBrief(i) {
  if (i.manual) return i;
  const b = baseItem(i);
  if (!pendingBrief(b)) return {...b,languageLabel:b.originalTitle ? "中文编译" : ""};
  return {...b,translation:"原文",languageLabel:"英文原文"};
}
export async function translateBriefs(_env,items) {
  return items.map(i=>({...baseItem(i),translation:i.translation||"原文"}));
}
