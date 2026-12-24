(function(){
const entries = [
  {"date": "2026-12-24", "title": "【操作練習】【高校／U18】共通更新試験大会（架空）の大会結果を更新しました。", "url": "competition/highschool.html"},
  {"date": "2026-12-24", "title": "【操作練習】【高校／U18】共通更新試験大会（架空）の対戦表を追加しました。", "url": "competition/highschool.html"},
  {"date": "2026-12-24", "title": "【操作練習】【高校／U18】共通更新試験大会（架空）の大会結果を掲載しました。", "url": "competition/highschool.html"},
 {date:"2026-12-14",title:"【中学校／U15】新人大会の大会結果を掲載しました。",url:"competition/junior.html"},
 {date:"2026-12-04",title:"【中学校】新人大会の対戦表を掲載しました。",url:"competition/junior.html"}
];
const root=document.getElementById("oba-news-list"); if(!root)return;
const today=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
const age=e=>(Date.parse(today)-Date.parse(e.date))/86400000;
const recent=root.dataset.recent==="true";
const visible=entries.filter(e=>age(e)>=0&&(!recent||age(e)<30)).sort((a,b)=>b.date.localeCompare(a.date));
root.replaceChildren();
for(const e of visible){const li=document.createElement("li"),t=document.createElement("time"),a=document.createElement("a");t.dateTime=e.date;t.textContent=e.date.replace(/-/g,".");a.href=e.url;a.textContent=e.title;li.append(t,a);root.append(li);}
if(!visible.length){const li=document.createElement("li");li.textContent=recent?"直近30日間の新着情報はありません。":"お知らせはありません。";root.append(li);}
})();