/* nahda-vote · shared survey engine (pages set window.EV before loading this file).
   Questions, options, dates and points come from the database (ev_forms), so the page and the
   server always validate the same lists. Answers are always sent with their Arabic values. */
(function(){
'use strict';
const SB='https://ttbzddqkiwzvwxzqkplm.supabase.co',KEY='sb_publishable_TwoP6f7968_xGpTpDRwl7g_olvo-ftO';
const EV=window.EV;
const T={
 back:{ar:'→ الفعاليات',en:'← Events'},langBtn:{ar:'English',en:'عربي'},
 loading:{ar:'جارٍ التحميل…',en:'Loading…'},loadFail:{ar:'تعذّر التحميل. تأكدوا من الاتصال بالإنترنت.',en:'Could not load. Please check your internet connection.'},
 retry:{ar:'حاولوا مرة أخرى',en:'Try again'},
 forParent:{ar:'لولي الأمر',en:'For parents'},forStudent:{ar:'للطالب',en:'For students'},
 ptsParent:{ar:p=>p+'\u00a0نقاط لكل ابن',en:p=>p+'\u00a0points per child'},ptsStudent:{ar:p=>p+'\u00a0نقاط للطالب',en:p=>p+'\u00a0points for the student'},
 openNow:{ar:'متاح الآن',en:'Open now'},opensOn:{ar:d=>'يُفتح '+d,en:d=>'Opens '+d},closedTag:{ar:'انتهت المشاركة',en:'Closed'},doneTag:{ar:'تمّت المشاركة ✓',en:'Done ✓'},
 untilD:{ar:d=>'حتى '+d,en:d=>'Until '+d},
 previewNote:{ar:'لم تُفتح المشاركة بعد، ويمكنكم الآن معاينة الأسئلة فقط.',en:'Not open yet. You can preview the questions only.'},
 notYet:{ar:d=>'لم تُفتح المشاركة بعد، وتبدأ '+d+'.',en:d=>'Participation has not opened yet; it starts '+d+'.'},
 allEnded:{ar:'انتهت المشاركة في هذه الفعالية، شكراً لكم.',en:'Participation in this event has ended. Thank you.'},
 previewBar:{ar:'معاينة: لن تُرسل الإجابات',en:'Preview: answers will not be sent'},
 previewEnd:{ar:'انتهت المعاينة',en:'End of preview'},previewEndM:{ar:d=>'لم تُرسل أي إجابة. تُفتح المشاركة '+d+'.',en:d=>'No answers were sent. Participation opens '+d+'.'},
 yourInfoP:{ar:'بياناتكم',en:'Your details'},yourInfoS:{ar:'بياناتك',en:'Your details'},
 onceP:{ar:'لنرصد النقاط باسم كل ابن',en:'So we can record the points for each child'},onceS:{ar:'لنرصد النقاط باسمك',en:'So we can record the points in your name'},
 parentName:{ar:'اسم ولي الأمر',en:'Parent’s name'},parentPhone:{ar:'رقم جوال ولي الأمر',en:'Parent’s mobile number'},
 addKid:{ar:'+ إضافة ابن آخر',en:'+ Add another child'},continue:{ar:'متابعة',en:'Continue'},remove:{ar:'حذف',en:'Remove'},
 privacy:{ar:'تُستخدم البيانات لرصد المكافأة فقط.',en:'Your details are used only to record the reward.'},
 kidN:{ar:['الابن الأول','الابن الثاني','الابن الثالث'],en:['First child','Second child','Third child']},
 gradeP:{ar:'الصف',en:'Year'},gradeS:{ar:'صفّك',en:'Your year'},
 klassP:{ar:'الفصل',en:'Class'},klassS:{ar:'فصلك',en:'Your class'},
 nameP:{ar:'اسم الطالب',en:'Student’s name'},nameS:{ar:'اسمك',en:'Your name'},
 chooseP:{ar:'اختاروا',en:'Select'},chooseS:{ar:'اختر',en:'Select'},
 chooseClassP:{ar:'اختاروا الفصل',en:'Choose the class'},chooseClassS:{ar:'اختر فصلك',en:'Choose your class'},
 classFirstP:{ar:'اختاروا الفصل أولاً',en:'Choose the class first'},classFirstS:{ar:'اختر فصلك أولاً',en:'Choose your class first'},
 yearFirstP:{ar:'اختاروا الصف أولاً',en:'Choose the year first'},yearFirstS:{ar:'اختر صفّك أولاً',en:'Choose your year first'},
 pickNameP:{ar:'اختاروا اسم ابنكم من القائمة',en:'Choose your child’s name'},pickNameS:{ar:'اختر اسمك من القائمة',en:'Choose your name'},
 loadingNames:{ar:'جارٍ تحميل الأسماء…',en:'Loading names…'},
 notListedP:{ar:'اسم ابني غير موجود في القائمة',en:'My child’s name is not listed'},notListedS:{ar:'اسمي غير موجود في القائمة',en:'My name is not listed'},
 typeNameP:{ar:'اكتبوا اسم الطالب الثلاثي',en:'Type the student’s full name (three names)'},typeNameS:{ar:'اكتب اسمك الثلاثي',en:'Type your full name (three names)'},
 typeHint:{ar:'سيُراجَع الاسم قبل رصد النقاط.',en:'The name will be checked before points are entered.'},
 eParent:{ar:'اكتبوا اسم ولي الأمر',en:'Please enter the parent’s name'},
 ePhone:{ar:'اكتبوا رقم جوال سعودي صحيحاً مثل 05XXXXXXXX',en:'Please enter a valid Saudi mobile number, e.g. 05XXXXXXXX'},
 eGradeP:{ar:n=>'اختاروا صف '+n,en:n=>'Please select the '+n.toLowerCase()+'’s year'},eGradeS:{ar:()=>'اختر صفّك',en:()=>'Please select your year'},
 eClassP:{ar:n=>'اختاروا فصل '+n,en:n=>'Please choose the '+n.toLowerCase()+'’s class'},eClassS:{ar:()=>'اختر فصلك',en:()=>'Please choose your class'},
 ePickP:{ar:n=>'اختاروا اسم '+n+' من القائمة',en:n=>'Please choose the '+n.toLowerCase()+'’s name from the list'},ePickS:{ar:()=>'اختر اسمك من القائمة',en:()=>'Please choose your name from the list'},
 eKidP:{ar:n=>'اكتبوا اسم '+n+' كاملاً',en:n=>'Please enter the '+n.toLowerCase()+'’s full name (three names)'},eKidS:{ar:()=>'اكتب اسمك كاملاً',en:()=>'Please enter your full name (three names)'},
 eDupKid:{ar:'اسم الابن مكرر في النموذج',en:'The same child is entered twice'},
 notSure:{ar:'لا نعلم',en:'Not sure'},
 weak:{ar:'ضعيف',en:'Poor'},excellent:{ar:'ممتاز',en:'Excellent'},of5:{ar:' من 5',en:' of 5'},
 next:{ar:'التالي',en:'Next'},writeHereP:{ar:'اكتبوا هنا…',en:'Write here…'},writeHereS:{ar:'اكتب هنا…',en:'Write here…'},send:{ar:'إرسال الاستبيان',en:'Submit survey'},finish:{ar:'إنهاء المعاينة',en:'Finish preview'},
 prev:{ar:'→ السابق',en:'← Previous'},sending:{ar:'نرسل الإجابات…',en:'Sending your answers…'},
 thanksP:{ar:'شكراً لكم',en:'Thank you'},thanksS:{ar:'شكراً لك',en:'Thank you'},
 helpsP:{ar:'رأيكم يساعدنا على خدمة أبنائكم بشكل أفضل.',en:'Your feedback helps us serve your children better.'},helpsS:{ar:'رأيك يساعدنا على التطوير.',en:'Your feedback helps us improve.'},
 bonus:{ar:p=>p+' نقاط مكافأة',en:p=>p+' bonus points'},
 forKids:{ar:(n,m)=>(m>1?'للأبناء: ':'للابن: ')+n.join(' و')+(m===2?' (لكلٍّ منهما)':m>2?' (لكلٍّ منهم)':''),en:(n,m)=>(m>1?'Each for ':'For ')+(m>2?n.slice(0,-1).join(', ')+' and '+n[m-1]:n.join(' and '))},
 forYou:{ar:n=>'لك يا '+n,en:n=>'For you, '+n},
 gotPtsP:{ar:'سُجّل رأيكم، وقد سبق تسجيل نقاط هذا الاستبيان لأبنائكم.',en:'Your feedback has been recorded; your children’s points for this survey were already registered.'},
 gotPtsS:{ar:'سُجّل رأيك، وقد سبق تسجيل نقاطك في هذا الاستبيان.',en:'Your feedback has been recorded; your points for this survey were already registered.'},
 already:{ar:n=>'سبق تسجيل نقاط هذا الاستبيان لـ: '+n.join('، ')+'.',en:n=>'Points for this survey were already recorded for: '+n.join(', ')+'.'},
 dupT:{ar:'تمّت المشاركة من قبل',en:'Already taken part'},
 dupMP:{ar:'سبق تسجيل مشاركتكم في هذا الاستبيان، والمشاركة مرة واحدة. شكراً لكم!',en:'Your participation in this survey has already been recorded; it can be done once. Thank you!'},
 dupMS:{ar:'سبق تسجيل مشاركتك في هذا الاستبيان، والمشاركة مرة واحدة. شكراً لك!',en:'Your participation in this survey has already been recorded; it can be done once. Thank you!'},
 invT:{ar:'تحقّقوا من البيانات',en:'Please check your details'},invM:{ar:'بعض البيانات غير صحيحة، ارجعوا إلى النموذج وصحّحوها.',en:'Some details are not valid. Please go back and correct them.'},back2form:{ar:'العودة إلى البيانات',en:'Back to my details'},
 limT:{ar:'محاولات كثيرة',en:'Too many attempts'},limM:{ar:'تجاوزتم عدد المحاولات المسموح، حاولوا بعد قليل.',en:'Too many attempts. Please try again a little later.'},
 closedT:{ar:'انتهت المشاركة',en:'Participation has closed'},closedM:{ar:'شكراً لاهتمامكم، انتهى وقت المشاركة.',en:'Thank you for your interest; the participation period has ended.'},
 notOpenT:{ar:'لم تُفتح المشاركة بعد',en:'Not open yet'},notOpenM:{ar:d=>'تُفتح المشاركة '+d+'.',en:d=>'Participation opens '+d+'.'},
 failT:{ar:'تعذّر الإرسال',en:'Could not send'},failM:{ar:'تأكدوا من الاتصال بالإنترنت ثم حاولوا مرة أخرى.',en:'Please check your internet connection and try again.'},
 backHub:{ar:'العودة إلى الاستبيانات',en:'Back to the surveys'},
 primaryOpt:{ar:g=>g+' · ابتدائي',en:g=>'Year '+g.slice(1)+' · Primary'},
 primaryHint:{ar:'المرحلة الابتدائية: شاركوا برأيكم دون نقاط، ولا يلزم اختيار الاسم.',en:'Primary stage: share your views without points; no name needed.'},
 ptsRange:{ar:(p,a,b)=>p+'\u00a0نقاط لكل ابن من '+a+' إلى '+b,en:(p,a,b)=>p+'\u00a0points per child in Years '+a.slice(1)+'–'+b.slice(1)},
 noPtsMsgP:{ar:'شكراً لمشاركتكم. مشاركة أولياء أمور المرحلة الابتدائية دون نقاط.',en:'Thank you for taking part. Primary-stage participation does not earn points.'}
};
let LANG='ar';try{LANG=localStorage.getItem('nv_lang')==='en'?'en':'ar';}catch(e){}
const t=(k,...a)=>{const v=T[k][LANG];return typeof v==='function'?v(...a):v;};
const ta=(k,...a)=>t(k+(F&&F.audience==='student'?'S':'P'),...a);
const L2=o=>o?(o[LANG]||o.ar):'';
const $=id=>document.getElementById(id);
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;};
const rpc=(fn,body,ms)=>{const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),ms||15000);
 return fetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},body:JSON.stringify(body)})
  .then(r=>{clearTimeout(tm);return r.ok?r.json():Promise.reject(r.status);});};
const MONTHS={ar:['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],en:['January','February','March','April','May','June','July','August','September','October','November','December']};
const DAYS={ar:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],en:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']};
/* dates are shown in Riyadh time (UTC+3), with Western digits */
const riy=s=>{const d=new Date(new Date(s).getTime()+3*3600e3);return {d:d.getUTCDate(),m:d.getUTCMonth(),w:d.getUTCDay()};};
const fmtDay=s=>{const x=riy(s);return LANG==='ar'?DAYS.ar[x.w]+' '+x.d+' '+MONTHS.ar[x.m]:DAYS.en[x.w]+' '+x.d+' '+MONTHS.en[x.m];};
const GRADES=['Y7','Y8','Y9','Y10','Y11','Y12','Y13','Y1','Y2','Y3','Y4','Y5','Y6'];
const isNp=g=>!!(F&&F.nopts&&F.nopts.includes(g));
const SEC={'الواحة':'Al Waha','دادان':'Dadan','جازان':'Jazan'};
const toEn=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const nk=x=>x.replace(/[ً-ْٰـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/عبد ال/g,'عبدال').replace(/\s+/g,' ').trim();
const fname=n=>{const w=String(n).trim().split(/\s+/);return /^(عبد|ابو|أبو|abd|abdul)$/i.test(w[0])&&w[1]?w[0]+' '+w[1]:w[0];};
const pad=n=>String(n).padStart(2,'0');
const ICON_P='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17.5" cy="9" r="2.4"/><path d="M15.5 14.4c.6-.2 1.3-.4 2-.4 2.5 0 4.5 2 4.5 4.6"/></svg>';
const ICON_S='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>';

let FORMS=[],SKEW=0,F=null,PREVIEW=false,DONE={},fam=null,stu=null,lastName={parent:'',phone:''};
let cur=0,ans=[],screen='s-load',lastRes=null,busy=false;
const now=()=>Date.now()+SKEW;
const state=f=>DONE[f.id]?'done':(f.open_at&&now()<Date.parse(f.open_at))?'soon':(f.close_at&&now()>Date.parse(f.close_at))?'closed':'open';

function show(id){screen=id;document.body.classList.toggle('inq',id==='s-q'||id==='s-send');
 document.querySelectorAll('.scr').forEach(s=>s.classList.remove('on','in'));const s=$(id);void s.offsetWidth;s.classList.add('on','in');$('app').scrollTop=0;burst();}

/* ---------- language ---------- */
function applyLang(){
 document.documentElement.lang=LANG;document.documentElement.dir=LANG==='ar'?'rtl':'ltr';document.title=L2(EV.docTitle);
 $('back').textContent=t('back');$('lang').textContent=t('langBtn');
 const R=LANG==='ar';$('back').style.right=R?'14px':'auto';$('back').style.left=R?'auto':'14px';$('lang').style.left=R?'14px':'auto';$('lang').style.right=R?'auto':'14px';
 if(screen==='s-load')drawLoad(); else if(screen==='s-intro')drawIntro(); else if(screen==='s-form')relabel(); else if(screen==='s-q')render(); else if(screen==='s-res'&&lastRes)result(lastRes,true);
 else if(screen==='s-send')$('s-send').querySelector('.msg').textContent=t('sending');
}
$('lang').onclick=()=>{LANG=LANG==='ar'?'en':'ar';try{localStorage.setItem('nv_lang',LANG);}catch(e){}applyLang();};

/* ---------- load ---------- */
let loadErr=false;
function drawLoad(){const s=$('s-load');s.innerHTML='';
 if(!loadErr){s.appendChild(el('div','orb'));s.appendChild(el('p','msg',t('loading')));return;}
 s.appendChild(el('div','big',t('failT')));s.appendChild(el('div','msg',t('loadFail')));const b=el('button','btn',t('retry'));b.style.marginTop='30px';b.onclick=load;s.appendChild(b);}
function load(){loadErr=false;drawLoad();
 rpc('ev_forms',{p_event:EV.id}).then(r=>{SKEW=r.now?Date.parse(r.now)-Date.now():0;FORMS=(Array.isArray(r.forms)?r.forms:[]).filter(f=>!EV.only||f.audience===EV.only);drawIntro();show('s-intro');})
  .catch(()=>{loadErr=true;drawLoad();});}

/* ---------- intro / hub ---------- */
function drawIntro(){const s=$('s-intro');s.innerHTML='';
 const lg=el('img','logo');lg.src='../lib/logo-light.png';lg.alt='Nahda International Academy';lg.width=154;lg.height=112;s.appendChild(lg);
 s.appendChild(el('div','kick',L2(EV.kick)));
 s.appendChild(el('h1',null,EV.title.ar));
 s.appendChild(el('div','en',EV.title.en));
 const ld=el('p','lead');ld.innerHTML=L2(EV.lead);s.appendChild(ld);
 FORMS.forEach(f=>{const st=state(f),c=el('button','card '+st);c.type='button';
  const ic=el('div','ci');ic.innerHTML=f.audience==='student'?ICON_S:ICON_P;
  const x=el('div','cx');x.appendChild(el('span','ct',L2(f.title)));x.appendChild(el('span','cd',L2(f.desc)));
  const pg=f.grades||[];x.appendChild(el('span','cp',(f.audience==='student'?t('ptsStudent',f.points):(f.nopts&&f.nopts.length&&pg.length?t('ptsRange',f.points,pg[0],pg[pg.length-1]):t('ptsParent',f.points)))+(st==='open'&&f.close_at?' · '+t('untilD',fmtDay(f.close_at)):'')));
  x.appendChild(el('span','badge',st==='open'?t('openNow'):st==='soon'?t('opensOn',fmtDay(f.open_at)):st==='done'?t('doneTag'):t('closedTag')));
  c.appendChild(ic);c.appendChild(x);
  if(st!=='open')c.setAttribute('aria-disabled','true');
  c.onclick=()=>{if(state(f)==='open')begin(f,false);};
  s.appendChild(c);});
 if(FORMS.length&&FORMS.every(f=>state(f)==='soon'))s.appendChild(el('div','prev',t('notYet',fmtDay(FORMS.map(f=>f.open_at).sort()[0]))));
 else if(FORMS.length&&FORMS.every(f=>state(f)==='closed'))s.appendChild(el('div','prev',t('allEnded')));
 if(EV.note)s.appendChild(el('p','fine',L2(EV.note)));
 s.appendChild(el('div','spacer'));
 s.appendChild(el('div','foot',L2(EV.foot)));
}

/* ---------- details ---------- */
const ROSTER={};
function getRoster(g){if(!ROSTER[g])ROSTER[g]=rpc('ald_roster',{p_grade:g}).catch(()=>{delete ROSTER[g];return null;});return ROSTER[g];}
function begin(f,preview){F=f;PREVIEW=preview;
 if(preview){startQ();return;}
 buildForm();show('s-form');}
function buildForm(){const s=$('s-form');s.innerHTML='';const P=F.audience==='parent';
 s.appendChild(el('div','h2'));s.lastChild.dataset.k='yourInfo';
 s.appendChild(el('div','sub'));s.lastChild.dataset.k='once';
 if(P){
  const l1=el('label');l1.htmlFor='f-parent';l1.dataset.k='parentName';s.appendChild(l1);
  const i1=el('input');i1.id='f-parent';i1.autocomplete='name';i1.maxLength=60;i1.dir='auto';i1.value=lastName.parent;s.appendChild(i1);
  const l2=el('label');l2.htmlFor='f-phone';l2.dataset.k='parentPhone';s.appendChild(l2);
  const i2=el('input');i2.id='f-phone';i2.type='tel';i2.inputMode='numeric';i2.placeholder='05XXXXXXXX';i2.maxLength=20;i2.value=lastName.phone;s.appendChild(i2);
 }
 const kb=el('div');kb.id='kids';s.appendChild(kb);
 if(P){const a=el('button','add');a.type='button';a.id='add';a.dataset.k='addKid';a.onclick=()=>{addKid();kb.lastElementChild.querySelector('.kg').focus();};s.appendChild(a);}
 const er=el('div','err');er.id='f-err';er.setAttribute('role','alert');s.appendChild(er);
 s.appendChild(el('div','spacer'));
 const go=el('button','btn');go.type='button';go.id='go2';go.dataset.k='continue';go.onclick=submitDetails;s.appendChild(go);
 s.appendChild(el('p','fine'));s.lastChild.dataset.k='privacy';
 const clr=()=>{if(er.textContent){er.textContent='';s.querySelectorAll('.bad').forEach(x=>x.classList.remove('bad'));}};
 s.oninput=clr;s.onchange=clr;
 addKid();}
function addKid(){const kb=$('kids');if(kb.children.length>=3)return;
 const grades=GRADES.filter(g=>F.grades.includes(g)||(F.audience==='parent'&&isNp(g)));
 const d=el('div','kid');
 d.innerHTML='<div class="kh"><span class="kt"></span><button class="rm" type="button"></button></div><label class="kl2"></label><select class="kg"><option value=""></option>'+grades.map(g=>'<option value="'+g+'"></option>').join('')+'</select><div class="khint knp" hidden></div><div class="kcw" hidden><label class="kl4"></label><select class="kc"></select></div><label class="kl3"></label><select class="ks" disabled><option value=""></option></select><div class="kother" hidden><label class="kl1"></label><input class="kn" maxlength="60" dir="auto"><div class="khint"></div></div>';
 const ids='k'+Math.random().toString(36).slice(2,8);
 [['.kg','.kl2'],['.kc','.kl4'],['.ks','.kl3'],['.kn','.kl1']].forEach(([a,b],i)=>{d.querySelector(a).id=ids+i;d.querySelector(b).htmlFor=ids+i;});
 d.querySelector('.rm').onclick=()=>{d.remove();relabel();};
 d.querySelector('.kg').onchange=()=>fillNames(d);
 d.querySelector('.kc').onchange=()=>{d.querySelector('.ks').value='';d.querySelector('.kother').hidden=true;nameOpts(d);};
 d.querySelector('.ks').onchange=()=>{const o=d.querySelector('.ks').value==='__other';d.querySelector('.kother').hidden=!o;if(o)d.querySelector('.kn').focus();};
 kb.appendChild(d);relabel();
 if(grades.length===1){d.querySelector('.kg').value=grades[0];fillNames(d);}}
function secOpts(d){const kc=d.querySelector('.kc'),cv=kc.value,secs=d._secs||[];
 kc.innerHTML='<option value=""></option>'+secs.map(()=>'<option></option>').join('');kc.options[0].textContent=ta('chooseClass');
 secs.forEach((x,i)=>{kc.options[i+1].value=x;kc.options[i+1].textContent=LANG==='en'?(SEC[x]||x):x;});
 kc.value=secs.includes(cv)?cv:'';d.querySelector('.kcw').hidden=secs.length<2;}
function nameOpts(d){const ks=d.querySelector('.ks'),cv=ks.value,all=d._list;
 if(!all){ks.disabled=true;ks.innerHTML='<option value=""></option>';ks.options[0].textContent=d.querySelector('.kg').value?t('loadingNames'):ta('yearFirst');return;}
 const secs=d._secs||[],sec=secs.length>1?d.querySelector('.kc').value:null;
 if(secs.length>1&&!sec){ks.disabled=true;ks.innerHTML='<option value=""></option>';ks.options[0].textContent=ta('classFirst');d.querySelector('.kother').hidden=true;return;}
 const allow=Array.isArray(F.allow)?F.allow:null;
 const list=all.filter(r=>(sec==null||r.sec===sec)&&(!allow||allow.includes(+r.id)));
 ks.disabled=false;ks.innerHTML='<option value=""></option>'+list.map(r=>'<option value="'+(+r.id)+'"></option>').join('')+(allow?'':'<option value="__other"></option>');
 ks.options[0].textContent=list.length?ta('pickName'):ta('choose');
 list.forEach((r,i)=>{ks.options[i+1].textContent=LANG==='en'&&r.en?r.en:r.ar;});
 if(!allow)ks.options[ks.options.length-1].textContent=ta('notListed');
 ks.value=[...ks.options].some(o=>o.value===cv)?cv:'';d.querySelector('.kother').hidden=ks.value!=='__other';}
function fillNames(d){const g=d.querySelector('.kg').value,np=isNp(g);d.querySelector('.kother').hidden=true;d.querySelector('.ks').value='';d._list=null;d._secs=[];d.querySelector('.kc').value='';
 d.querySelector('.knp').hidden=!np;d.querySelector('.ks').hidden=np;d.querySelector('.kl3').hidden=np;secOpts(d);nameOpts(d);
 if(!g||np)return;
 getRoster(g).then(list=>{if(d.querySelector('.kg').value!==g)return;
  d._list=list||[];d._secs=[...new Set(d._list.map(r=>r.sec).filter(Boolean))];secOpts(d);nameOpts(d);
  if((!list||!list.length)&&!Array.isArray(F.allow)){d.querySelector('.ks').value='__other';d.querySelector('.kother').hidden=false;}});}
function relabel(){const s=$('s-form');if(!s.firstChild)return;
 const map={yourInfo:ta('yourInfo'),once:ta('once'),parentName:t('parentName'),parentPhone:t('parentPhone'),addKid:t('addKid'),continue:t('continue'),privacy:t('privacy')};
 s.querySelectorAll('[data-k]').forEach(e=>{e.textContent=map[e.dataset.k];});
 const kb=$('kids'),P=F.audience==='parent';
 [...kb.children].forEach((k,i)=>{const kt=k.querySelector('.kt');kt.textContent=P?t('kidN')[i]:'';k.querySelector('.kh').style.display=P?'':'none';
  const rm=k.querySelector('.rm');rm.textContent=t('remove');rm.style.display=i?'':'none';
  k.querySelector('.kl1').textContent=ta('typeName');k.querySelector('.kl2').textContent=ta('grade');k.querySelector('.kl3').textContent=ta('name');k.querySelector('.kl4').textContent=ta('klass');
  const kg=k.querySelector('.kg');[...kg.options].forEach((o,j)=>{o.textContent=j?(isNp(o.value)?t('primaryOpt',o.value):o.value):ta('choose');});
  k.querySelector('.kother .khint').textContent=t('typeHint');k.querySelector('.knp').textContent=t('primaryHint');
  secOpts(k);nameOpts(k);});
 const a=$('add');if(a)a.style.display=kb.children.length>=3?'none':'';
 if($('f-err').dataset.k)validate(true);}
function validate(quiet){const P=F.audience==='parent';
 const p=P?$('f-parent').value.trim():'',ph=P?toEn($('f-phone').value).replace(/\D/g,''):'';
 const boxes=[...$('kids').children];
 const kids=boxes.map(k=>{const g=k.querySelector('.kg').value,v=k.querySelector('.ks').value;
  if(g&&isNp(g))return {grade:g,name:'',np:true};
  if(g&&(k._secs||[]).length>1&&!k.querySelector('.kc').value)return {grade:g,name:'',needClass:true};
  if(v&&v!=='__other'){const r=(k._list||[]).find(x=>String(x.id)===v);return {sid:+v,name:r?r.ar:'',en:r?r.en:'',grade:g};}
  return {name:k.querySelector('.kn').value.trim().replace(/\s+/g,' '),grade:g,other:v==='__other'};});
 let e='',kk='',bi=0,fld='';
 if(P&&!p){e=t('eParent');kk='p';}else if(P&&!/^(009665|9665|05|5)\d{8}$/.test(ph)){e=t('ePhone');kk='ph';}
 else kids.some((c,i)=>{bi=i;const n=t('kidN')[i];
  if(!c.grade){e=ta('eGrade',n);fld='.kg';return true;}
  if(c.np)return false;
  if(c.needClass){e=ta('eClass',n);fld='.kc';return true;}
  if(!c.sid&&!c.other){e=ta('ePick',n);fld='.ks';return true;}
  if(!c.sid&&c.name.split(' ').length<2){e=ta('eKid',n);fld='.kn';return true;}
  if(kids.slice(0,i).some(o=>!o.np&&((c.sid&&o.sid===c.sid)||nk(o.name)===nk(c.name)))){e=t('eDupKid');fld=c.sid?'.ks':'.kn';return true;}});
 if(fld)kk='k';
 const fe=$('f-err');fe.textContent=e;fe.dataset.k=e?kk:'';
 document.querySelectorAll('#s-form .bad').forEach(x=>x.classList.remove('bad'));
 if(e){const f=kk==='p'?$('f-parent'):kk==='ph'?$('f-phone'):(boxes[bi]&&boxes[bi].querySelector(fld));if(f){f.classList.add('bad');if(!quiet){f.focus();f.scrollIntoView({block:'center',behavior:'smooth'});}}}
 if(e)return null;
 const ch=kids.map(c=>c.np?{grade:c.grade,np:true}:c.sid?{sid:c.sid,name:c.name,en:c.en,grade:c.grade}:{name:c.name,grade:c.grade});
 return P?{parent:p,phone:ph,children:ch}:{student:ch[0]};}
const wire=c=>c.np?{grade:c.grade}:c.sid?{sid:c.sid}:{name:c.name,grade:c.grade};
function submitDetails(){const v=validate();if(!v)return;
 if(F.audience==='parent'){fam=v;lastName={parent:v.parent,phone:$('f-phone').value.trim()};}else stu=v;
 const go=$('go2');go.disabled=true;
 const body=F.audience==='parent'?{form:F.id,phone:v.phone,children:v.children.map(wire)}:{form:F.id,student:wire(v.student)};
 rpc('ev_status',{p:body},8000).then(st=>{if(st&&st.done){DONE[F.id]=true;result({ok:false,duplicate:true});return true;}}).catch(()=>{})
  .then(d=>{go.disabled=false;if(!d)startQ();});}

/* ---------- questions ---------- */
function startQ(){cur=0;const Q=F.schema.q;ans=new Array(Q.length).fill(null);
 const r=$('route');r.innerHTML='';for(let i=0;i<Q.length;i++)r.appendChild(document.createElement('i'));render();show('s-q');}
const lbl=(q,v)=>{if(LANG!=='en'||!q.oe)return v;const i=q.o.indexOf(v);return i<0?v:q.oe[i];};
function render(){const Q=F.schema.q,q=Q[cur];
 $('qn').textContent=pad(cur+1)+' / '+pad(Q.length);
 [...$('route').children].forEach((r,i)=>{r.className=i<cur?'d':i===cur?'c':'';});
 const b=$('qbody');b.innerHTML='';b.className='in';b.style.display='flex';b.style.flexDirection='column';
 if(PREVIEW)b.appendChild(el('div','prev',t('previewBar')));
 b.appendChild(el('div','word',LANG==='en'&&q.we?q.we:q.w));
 const qq=el('div','q',LANG==='en'?q.qe:q.q);qq.setAttribute('role','heading');qq.setAttribute('aria-level','2');qq.setAttribute('aria-live','polite');b.appendChild(qq);
 const last=cur===Q.length-1,endTxt=PREVIEW?t('finish'):t('send');
 if(q.t==='one'){const os=el('div','opts');q.o.forEach((val,i)=>{const o=el('button','opt');o.type='button';
   o.innerHTML='<span class="k"></span><span class="t"></span>';o.querySelector('.k').textContent=(LANG==='en'?'ABCDEFGH':'أبجدهوزح')[i];o.querySelector('.t').textContent=lbl(q,val);
   o.setAttribute('aria-pressed',ans[cur]===val);if(ans[cur]===val)o.classList.add('sel');o.onclick=()=>pick(o,val,os);os.appendChild(o);});b.appendChild(os);}
 if(q.t==='rate'){const os=el('div','stars');[1,2,3,4,5].forEach(v=>{const o=el('button','star'+(+ans[cur]>=v?' on':''),'★');o.type='button';o.setAttribute('aria-label',v+t('of5'));o.setAttribute('aria-pressed',+ans[cur]===v);
   o.onclick=()=>{[...os.children].forEach((c,i)=>c.classList.toggle('on',i<v));const ns=$('qbody').querySelector('.ns');if(ns){ns.classList.remove('on');ns.setAttribute('aria-pressed','false');}pick(o,String(v),os,true);};os.appendChild(o);});
   const lg=el('div','slab');lg.appendChild(el('span',null,t('weak')));lg.appendChild(el('span',null,t('excellent')));b.appendChild(os);b.appendChild(lg);
   if(q.na){const nw=el('div','chips');const c=el('button','chip ns'+(ans[cur]==='na'?' on':''),t('notSure'));c.type='button';c.setAttribute('aria-pressed',ans[cur]==='na');
    c.onclick=()=>{if(busy)return;[...os.children].forEach(x=>{x.classList.remove('on');x.setAttribute('aria-pressed','false');});c.classList.add('on');c.setAttribute('aria-pressed','true');busy=true;ans[cur]='na';setTimeout(()=>{busy=false;advance();},450);};nw.appendChild(c);b.appendChild(nw);}}
 if(q.t==='multi'){const sel=new Set(ans[cur]||[]);const os=el('div','chips');const nx=el('button','btn next',last?endTxt:t('next'));nx.type='button';
   q.o.forEach(val=>{const c=el('button','chip'+(sel.has(val)?' on':''),lbl(q,val));c.type='button';c.setAttribute('aria-pressed',sel.has(val));c.onclick=()=>{if(sel.has(val))sel.delete(val);else{if(val===q.x)sel.clear();else{sel.delete(q.x);if(q.max&&sel.size>=q.max)return;}sel.add(val);}
     [...os.children].forEach((x,i)=>{const on=sel.has(q.o[i]);x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});nx.disabled=!sel.size;ans[cur]=q.o.filter(o=>sel.has(o));};os.appendChild(c);});
   nx.disabled=!sel.size;nx.onclick=()=>{ans[cur]=q.o.filter(o=>sel.has(o));advance();};b.appendChild(os);b.appendChild(nx);}
 if(q.t==='text'){const tx=el('textarea');tx.dir='auto';tx.maxLength=500;tx.placeholder=ta('writeHere');tx.setAttribute('aria-label',LANG==='en'?q.qe:q.q);tx.value=ans[cur]||'';tx.oninput=()=>{ans[cur]=tx.value;};
   const nx=el('button','btn next',last?endTxt:t('next'));nx.type='button';nx.onclick=()=>{ans[cur]=tx.value.trim()||null;advance();};b.appendChild(tx);b.appendChild(nx);}
 if(cur>0){const bk=el('button','qback',t('prev'));bk.type='button';bk.onclick=()=>{cur--;render();};b.appendChild(bk);}
}
function pick(o,val,os,keep){if(busy)return;busy=true;ans[cur]=val;if(!keep){os.querySelectorAll('.opt').forEach(x=>{x.classList.remove('sel');x.setAttribute('aria-pressed','false');});o.classList.add('sel');o.setAttribute('aria-pressed','true');}os.classList.add('lock');sparkAt(o);
 setTimeout(()=>{busy=false;advance();},600);}
function advance(){if(cur<F.schema.q.length-1){cur++;render();burst();}else submit();}
function submit(){
 if(PREVIEW){result({preview:true});return;}
 show('s-send');$('s-send').querySelector('.msg').textContent=t('sending');
 const body=F.audience==='parent'?{form:F.id,parent:fam.parent,phone:fam.phone,children:fam.children.map(wire),answers:ans}:{form:F.id,student:wire(stu.student),answers:ans};
 rpc('ev_submit',{p:body},20000).then(r=>result(r)).catch(()=>result({ok:false,net:true}));}

/* ---------- result ---------- */
function result(r,relang){lastRes=r;const s=$('s-res');s.innerHTML='';const add=(tag,cls,txt)=>{const e=el(tag,cls,txt);s.appendChild(e);return e;};
 const hubBtn=()=>{const b=add('button','btn',t('backHub'));b.type='button';b.style.marginTop='30px';b.onclick=()=>{drawIntro();show('s-intro');};};
 if(r.preview){add('div','big',t('previewEnd'));add('div','msg',t('previewEndM',fmtDay(F.open_at)));hubBtn();}
 else if(r.ok){DONE[F.id]=true;
  add('div','big',ta('thanks'));add('div','msg',ta('helps'));
  const aw=Array.isArray(r.awarded)?r.awarded:[];
  if(r.points>0&&aw.length){const st=add('div','stamp'+(relang?' go':''));st.appendChild(el('b',null,t('bonus',r.points)));
   const nm=aw.map(n=>{const kid=(fam&&fam.children||[]).concat(stu?[stu.student]:[]).find(c=>c.name&&nk(c.name)===nk(n));return '⁨'+fname(LANG==='en'&&kid&&kid.en?kid.en:n)+'⁩';});
   st.appendChild(el('span',null,F.audience==='student'?t('forYou',nm[0]):t('forKids',nm,nm.length)));}
  else add('div','msg',r.nopoints?t('noPtsMsgP'):ta('gotPts'));
  if(r.already&&r.already.length&&aw.length)add('div','fine',t('already',r.already.map(n=>'⁨'+n+'⁩')));
  hubBtn();}
 else if(r.duplicate){DONE[F.id]=true;add('div','big',t('dupT'));add('div','msg',ta('dupM'));hubBtn();}
 else if(r.invalid){add('div','big',t('invT'));add('div','msg',t('invM'));const b=add('button','btn',t('back2form'));b.type='button';b.style.marginTop='30px';b.onclick=()=>show('s-form');}
 else if(r.limited){add('div','big',t('limT'));add('div','msg',t('limM'));hubBtn();}
 else if(r.notopen){add('div','big',t('notOpenT'));add('div','msg',t('notOpenM',fmtDay(r.open_at||F.open_at)));hubBtn();}
 else if(r.closed){add('div','big',t('closedT'));add('div','msg',t('closedM'));hubBtn();}
 else{add('div','big',t('failT'));add('div','msg',t('failM'));const b=add('button','btn',t('retry'));b.type='button';b.style.marginTop='30px';b.onclick=submit;}
 add('div','spacer');add('div','foot',L2(EV.foot));
 if(relang)return;
 show('s-res');
 const st=s.querySelector('.stamp');if(st){st.classList.add('go');setTimeout(confetti,1000);}
}

applyLang();load();

/* ---------- background: gold dust + bursts ---------- */
const cv=$('fx'),cx=cv.getContext('2d');let W,H,SP=[],BURST=[];
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function rs(){const D=Math.min(2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;cx.setTransform(D,0,0,D,0,0);}
rs();addEventListener('resize',rs);
for(let i=0;i<70;i++)SP.push({x:Math.random(),y:Math.random(),r:.4+Math.random()*1.6,v:.01+Math.random()*.03,t:Math.random()*6});
function burst(){if(RM)return;for(let i=0;i<22;i++){const a=Math.random()*Math.PI*2,sp=1+Math.random()*3;BURST.push({x:W/2,y:H*.3,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:1});}}
function sparkAt(e){if(RM)return;const r=e.getBoundingClientRect();for(let i=0;i<16;i++){const a=Math.random()*Math.PI*2,sp=1+Math.random()*2.5;BURST.push({x:r.left+r.width*.15,y:r.top+r.height/2,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:1});}}
function confetti(){if(RM)return;const C=['#E3D2AA','#CF8044','#99DAEE','#ffffff'];for(let i=0;i<120;i++)BURST.push({x:W/2,y:H*.45,vx:(Math.random()-.5)*9,vy:-Math.random()*9-2,l:1.6,g:.12,c:C[i%4],sq:1});}
let t0=performance.now();
function loop(tm){const dt=Math.min(50,tm-t0)/16.7;t0=tm;cx.clearRect(0,0,W,H);
 SP.forEach(p=>{if(!RM){p.y-=p.v*dt*.01;p.t+=.03*dt;}if(p.y<0)p.y=1;cx.globalAlpha=.25+.35*Math.sin(p.t)**2;cx.fillStyle='#f3e3bd';cx.beginPath();cx.arc(p.x*W,p.y*H,p.r,0,7);cx.fill();});
 BURST=BURST.filter(b=>b.l>0);BURST.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=(b.g||0)*dt;b.vx*=.98;b.l-=.02*dt;cx.globalAlpha=Math.max(0,Math.min(1,b.l));cx.fillStyle=b.c||'#f3e3bd';
  if(b.sq)cx.fillRect(b.x,b.y,6,9);else{cx.beginPath();cx.arc(b.x,b.y,2,0,7);cx.fill();}});
 cx.globalAlpha=1;requestAnimationFrame(loop);}
requestAnimationFrame(loop);
})();
