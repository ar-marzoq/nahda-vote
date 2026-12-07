/* nahda-vote · "download students' points" (shared by all dashboards).
   NVPoints.download({rows, cols, lang, file})
   rows: [{student, grade, sid, col, points, recorded, verified}] — one row per awarded points record
   cols: ordered list of column labels (event/activity names) used in rows[].col
   Builds one sheet per student (year, class, name, points per column, total, recorded status). */
(function(){
'use strict';
const SB='https://ttbzddqkiwzvwxzqkplm.supabase.co',KEY='sb_publishable_TwoP6f7968_xGpTpDRwl7g_olvo-ftO';
const GR=['Y7','Y8','Y9','Y10','Y11','Y12','Y13'];
const SEC_EN={'الواحة':'Al Waha','دادان':'Dadan','جازان':'Jazan'};
const L={ar:{year:'الصف',cls:'الفصل',name:'الطالب',total:'مجموع النقاط',rec:'حالة الرصد',all:'رُصدت كلها',part:'رُصد بعضها',none:'لم تُرصد',list:'من قائمة الطلاب',yes:'نعم',no:'يحتاج مراجعة',sheet:'نقاط الطلاب',byYear:'المجموع حسب الصف',students:'عدد الطلاب',pts:'مجموع النقاط',empty:'لا توجد نقاط بعد'},
 en:{year:'Year',cls:'Class',name:'Student',total:'Total points',rec:'Entry status',all:'All entered',part:'Partly entered',none:'Not entered',list:'From student list',yes:'Yes',no:'Needs review',sheet:'Student points',byYear:'Totals by year',students:'Students',pts:'Total points',empty:'No points yet'}};
let ROSTER=null;
function roster(){
 if(ROSTER)return ROSTER;
 ROSTER=Promise.all(GR.map(g=>fetch(SB+'/rest/v1/rpc/ald_roster',{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},body:JSON.stringify({p_grade:g})})
   .then(r=>r.ok?r.json():Promise.reject(r.status)).then(a=>(Array.isArray(a)?a:[]).map(x=>Object.assign({grade:g},x)))))
  .then(all=>{const m={};all.flat().forEach(x=>{m[x.id]=x;});return m;})
  .catch(()=>{ROSTER=null;return {};});
 return ROSTER;
}
const norm=n=>String(n||'').replace(/[ً-ْٰـ‌-‏]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/عبد ال/g,'عبدال').replace(/\s+/g,' ').trim();
function download(o){
 const T=L[o.lang==='en'?'en':'ar'];
 return roster().then(R=>{
  const S={};
  (o.rows||[]).filter(r=>r&&+r.points>0).forEach(r=>{
   const k=r.sid!=null?'s'+r.sid:norm(r.student)+'|'+r.grade;
   const s=S[k]=S[k]||{student:r.student,grade:r.grade,sid:null,cols:{},total:0,n:0,rec:0,verified:true};
   if(r.sid!=null&&s.sid==null)s.sid=r.sid;
   s.cols[r.col]=(s.cols[r.col]||0)+(+r.points||0);s.total+=+r.points||0;s.n++;if(r.recorded)s.rec++;if(!r.verified)s.verified=false;
  });
  const list=Object.values(S).map(s=>{const ro=s.sid!=null?R[s.sid]:null;return Object.assign(s,{sec:ro&&ro.sec?ro.sec:'',en:ro&&ro.en?ro.en:''});});
  const gi=g=>{const i=GR.indexOf(g);return i<0?99:i;};
  list.sort((a,b)=>gi(a.grade)-gi(b.grade)||String(a.sec).localeCompare(String(b.sec),'ar')||String(a.student).localeCompare(String(b.student),'ar'));
  const secName=x=>o.lang==='en'?(SEC_EN[x]||x):x;
  const rows=list.map(s=>Object.assign({[T.year]:s.grade,[T.cls]:secName(s.sec),[T.name]:o.lang==='en'&&s.en?s.en:s.student},
   ...(o.cols||[]).map(c=>({[c]:s.cols[c]||0})),
   {[T.total]:s.total,[T.rec]:s.rec===s.n?T.all:s.rec?T.part:T.none,[T.list]:s.verified?T.yes:T.no}));
  const byYear=[...GR,...new Set(list.map(s=>s.grade).filter(g=>!GR.includes(g)))].map(g=>{const x=list.filter(s=>s.grade===g);return Object.assign({[T.year]:g,[T.students]:x.length},...(o.cols||[]).map(c=>({[c]:x.reduce((a,s)=>a+(s.cols[c]||0),0)})),{[T.pts]:x.reduce((a,s)=>a+s.total,0)});});
  const wb=XLSX.utils.book_new(),rtl=o.lang!=='en';
  const add=(name,data)=>{const ws=XLSX.utils.json_to_sheet(data.length?data:[{'':T.empty}]);ws['!views']=[{RTL:rtl}];
   const keys=Object.keys(data[0]||{'':1});ws['!cols']=keys.map(k=>({wch:k===T.name?34:Math.max(10,String(k).length+2)}));XLSX.utils.book_append_sheet(wb,ws,name);};
  add(T.sheet,rows);add(T.byYear,byYear);
  wb.Workbook={Views:[{RTL:rtl}]};
  XLSX.writeFile(wb,(o.file||'points')+'-'+new Date().toISOString().slice(0,10)+'.xlsx');
  return list.length;
 });
}
window.NVPoints={download};
})();
