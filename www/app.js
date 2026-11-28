const START = new Date(2026,10,29), END = new Date(2027,1,20);
const weekday = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const homeTasks = [
["4:45 AM","Wake up, drink water and wash face"],
["5:00–6:00 AM","Outdoor workout at Dhurwa Dam"],
["6:00–6:45 AM","Cool down, bath and get ready"],
["6:45–7:15 AM","Breakfast"],
["7:15–9:15 AM","SSC CHSL – Maths"],
["9:15–9:30 AM","Short break"],
["9:30–10:30 AM","SSC CHSL – Reasoning"],
["10:30–11:00 AM","Fruit and curd / healthy snack"],
["11:00 AM–12:00 PM","SSC CHSL – English"],
["12:00–1:00 PM","GK and current affairs"],
["1:00–2:15 PM","Lunch and rest"],
["2:15–4:15 PM","Coding and practical programming"],
["4:15–4:30 PM","Short break"],
["4:30–5:30 PM","Career skills and English practice"],
["5:30–6:30 PM","Walk, freshen up and evening snack"],
["6:30–7:30 PM","SSC practice questions and revision"],
["7:30–8:30 PM","Dinner and daily review"],
["8:30–9:00 PM","Relax and prepare for sleep"],
["9:00 PM","Sleep"]
];
const collegeTasks = [
["4:45 AM","Wake up and drink water"],["5:00–6:00 AM","Outdoor workout"],
["6:00–7:15 AM","Bath, get ready and breakfast"],["7:15–8:00 AM","SSC Maths revision"],
["8:00 AM onwards","College and travel (adjust to your actual college hours)"],
["During breaks","Vocabulary, GK or short notes"],["After college","Lunch and 30-minute rest"],
["4:00–5:30 PM","Coding practice"],["5:30–6:00 PM","Snack and break"],
["6:00–7:00 PM","SSC Reasoning / English"],["7:00–7:45 PM","Career skill learning"],
["7:45–8:15 PM","Dinner"],["8:15–8:45 PM","Revision and tomorrow's planning"],
["9:00 PM","Sleep"]
];
const workouts = [
["Sunday","Recovery","Optional gentle walk 15–20 min; stretch 10 min."],
["Monday","Chest, shoulders and core","Push-ups 3×12; wide push-ups 3×10; pike push-ups 3×8; scapular push-ups 2×12; plank 3×30 sec; mountain climbers 2×20."],
["Tuesday","Legs and glutes","Squats 3×15; reverse lunges 3×10 each leg; glute bridges 3×15; calf raises 3×20; wall sit 2×30 sec."],
["Wednesday","Cardio and abs","Brisk walk 10 min; jog 15 min; mountain climbers 3×30 sec; bicycle crunches 3×15; side plank 2×30 sec each side; easy walk 5 min."],
["Thursday","Back and arms","Reverse snow angels 3×12; prone Y-T-W raises 3×8 each; superman 3×12; self-resisted biceps curls 3×12 each; scapular push-ups 3×12."],
["Friday","Full body","Squats 3×15; push-ups 3×10; reverse lunges 3×10 each leg; mountain climbers 3×30 sec; glute bridges 3×15; plank 3×30 sec."],
["Saturday","Stamina","Warm-up walk 5 min; brisk walk 15 min; jog 20 min; slow walk 5 min; stretch 5 min."]
];
const key = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const read = () => {try{return JSON.parse(localStorage.getItem("tw12-progress")||"{}")}catch{return {}}};
let data = read(), selected = new Date(), college = false;
const $ = id => document.getElementById(id);
function dayNumber(d){return Math.floor((new Date(d.getFullYear(),d.getMonth(),d.getDate())-START)/86400000)+1}
function tasksFor(d){return (college?collegeTasks:homeTasks).map((t,i)=>({id:`${college?"c":"h"}-${i}`,time:t[0],name:t[1]}))}
function renderTasks(){
 const d=selected, k=key(d), arr=tasksFor(d), saved=data[k]||{};
 $("dateTitle").textContent=`Day ${Math.max(1,Math.min(84,dayNumber(d)))} · ${weekday[d.getDay()]}`;
 $("taskList").innerHTML="";
 arr.forEach(t=>{
  const checked=!!saved[t.id], row=document.createElement("label");row.className="task"+(checked?" checked":"");
  row.innerHTML=`<input type="checkbox" ${checked?"checked":""}><span><strong></strong><small></small></span>`;
  row.querySelector("strong").textContent=t.name;row.querySelector("small").textContent=t.time;
  row.querySelector("input").addEventListener("change",e=>{data[k]=data[k]||{};data[k][t.id]=e.target.checked;save();renderAll()});
  $("taskList").appendChild(row);
 });
 $("collegeToggle").checked=college;
}
function save(){localStorage.setItem("tw12-progress",JSON.stringify(data))}
function completeDays(){let n=0;for(let i=0;i<84;i++){let d=new Date(START);d.setDate(d.getDate()+i);let obj=data[key(d)]||{};if(Object.values(obj).some(Boolean))n++}return n}
function renderHeader(){
 let n=Math.max(1,Math.min(84,dayNumber(selected))), obj=data[key(selected)]||{}, total=tasksFor(selected).length, done=Object.values(obj).filter(Boolean).length, pct=Math.round(done/total*100);
 $("dayLabel").textContent=`Day ${n} of 84`;$("percent").textContent=pct+"%";$("barFill").style.width=pct+"%";
 $("doneCount").textContent=done;$("daysDone").textContent=completeDays();$("leftDays").textContent=84-completeDays();
 $("pTasks").textContent=Object.values(data).reduce((a,o)=>a+Object.values(o).filter(Boolean).length,0);$("pDays").textContent=completeDays();
}
function renderWorkouts(){$("workoutList").innerHTML=workouts.map(w=>`<div class="workday"><h3>${w[0]} – ${w[1]}</h3><p>${w[2]}</p></div>`).join("")}
function renderCalendar(){
 $("calendar").innerHTML="";
 for(let i=0;i<84;i++){let d=new Date(START);d.setDate(d.getDate()+i);let obj=data[key(d)]||{}, done=Object.values(obj).some(Boolean), el=document.createElement("div");el.className="calday"+(done?" done":"")+(key(d)===key(new Date())?" today":"");el.textContent=i+1;el.title=key(d);$("calendar").appendChild(el)}
}
function renderAll(){renderTasks();renderHeader();renderCalendar()}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tab,.panel").forEach(x=>x.classList.remove("active"));b.classList.add("active");$(b.dataset.tab).classList.add("active")}));
$("datePicker").min=key(START);$("datePicker").max=key(END);$("datePicker").value=key(selected);
$("datePicker").addEventListener("change",e=>{selected=new Date(e.target.value+"T12:00:00");renderAll()});
$("collegeToggle").addEventListener("change",e=>{college=e.target.checked;renderTasks();renderHeader()});
$("exportBtn").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="my-12-week-progress.json";a.click();URL.revokeObjectURL(url)});
renderWorkouts();renderAll();
async function enableWakeAlarm(){
 const status=$("alarmStatus"), time=$("alarmTime").value||"04:45";
 try{
  const L=window.Capacitor?.Plugins?.LocalNotifications;
  if(!L){status.textContent="Use the installed Android app to set this reminder.";return}
  const perm=await L.requestPermissions();
  if(perm.display!=="granted"){status.textContent="Allow notifications in Android settings first.";return}
  const [hh,mm]=time.split(":").map(Number);
  await L.cancel({notifications:[{id:445}]});
  await L.schedule({notifications:[{id:445,title:"Wake up – Day by day!",body:"It's time to get up, drink water and prepare for your workout.",schedule:{on:{hour:hh,minute:mm},every:"day",allowWhileIdle:true},sound:"default"}]});
  status.textContent="Daily wake-up reminder enabled for "+time+".";
 }catch(e){status.textContent="Could not set reminder. Check notification permission."}
}
$("alarmBtn")?.addEventListener("click",enableWakeAlarm);
$("focusSetupBtn")?.addEventListener("click",()=>{
 $("focusStatus").textContent="Open Android Settings → Accessibility → Installed/Downloaded apps → 12-Week Transformation → turn on the service. Menu names vary by phone. Return here when enabled.";
});
