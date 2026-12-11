const P=[
{n:4,name:"Complete the text",gaps:1,t:20,desc:"Read the text and choose the best option (A, B or C) for each numbered gap.",
title:"Working from Home",
text:"More and more people are working from home these days. For many employees, the biggest {1} is that they save time because they do not need to travel to the office. They can also spend {2} time with their families. However, working at home is not always easy. Some people find it hard to {3} focused because there are many distractions, and others feel lonely {4} they miss talking to their colleagues. To stay productive, experts suggest that you {5} a quiet place to work and follow a daily routine. It is also important to take short breaks {6} the day. Sitting for many hours is bad for your health. Companies should also give workers the right equipment, {7} a comfortable chair and a good internet connection. With a little {8}, remote work can be a great experience.",
items:[
[["advantage","advantageous","advantaging"],0,"A noun is needed after “the biggest”: advantage."],
[["many","more","few"],1,"“Time” is uncountable, so we use “more”, not “many” or “few”."],
[["stay","staying","stayed"],0,"After “hard to” we use the base form of the verb: stay."],
[["because","although","so"],0,"“Because” gives the reason why they feel lonely."],
[["find","finding","to find"],0,"After “suggest that you” we use the base verb: find."],
[["during","between","while"],0,"“During the day” means at some point within the day."],
[["such as","so that","as if"],0,"“Such as” introduces examples: a chair and an internet connection."],
[["organize","organization","organized"],1,"After “a little” we need a noun: organization."]]},
{n:5,name:"Find the information",t:40,desc:"Read the text and answer each question. The answer is in the text, sometimes with different words (paraphrase).",
title:"Green Bytes Workshop",
text:"Green Bytes, a small technology company in Medellín, will hold a free workshop on 14 March at the city library. The event is for young people who want to learn how to build simple mobile apps. It will start at 9:00 a.m. and finish at 1:00 p.m.\nThe workshop will be led by Camila Ortiz, a software engineer with eight years of experience. She will teach participants how to design an app for recycling. Each participant must bring a laptop, but the company will lend one to anyone who does not have one.\nPlaces are limited to 40 people, so students need to register online before 10 March. Those who complete the workshop will receive a certificate and a chance to win a part-time internship at Green Bytes.",
items:[
["Where will the workshop take place?",["At the Green Bytes office","At the city library","At a university"],1,"“…at the city library” (first paragraph)."],
["How long will the workshop last?",["Three hours","Four hours","Five hours"],1,"“Start at 9:00 a.m. and finish at 1:00 p.m.” = four hours."],
["Who is Camila Ortiz?",["A participant","The instructor","The company’s director"],1,"“The workshop will be led by Camila Ortiz”: she is the instructor."],
["What will participants learn to design?",["A game","An app about recycling","A website"],1,"“…how to design an app for recycling.”"],
["What happens if a participant has no laptop?",["They cannot join","The company will provide one","They must buy one"],1,"“The company will lend one”: lend = provide for a short time."],
["When is the deadline to register?",["Before 14 March","Before 10 March","On the day of the workshop"],1,"“…register online before 10 March.”"],
["What will people who finish the workshop receive?",["A laptop","A certificate and a chance to win an internship","A full-time job"],1,"“…a certificate and a chance to win a part-time internship.”"]]},
{n:6,name:"Read between the lines",t:40,desc:"Read the text and choose the best answer (A, B, C or D). The answer is not written directly: use the clues.",
title:"Daniel’s Monday",
text:"Daniel arrived at the office at 7:45 a.m., an hour earlier than usual. He did not greet his coworkers and went straight to his desk. He checked his phone three times in ten minutes and kept looking at the clock on the wall.\nAt 9:00, his manager called him into a meeting room. When Daniel came out twenty minutes later, he was smiling, and he immediately called his wife. Later, he ordered a cake for the whole team.",
items:[
["How did Daniel probably feel before the meeting?",["Bored","Nervous","Angry","Relaxed"],1,"Clues: he came early, checked his phone and looked at the clock often. These are signs of nervousness."],
["What kind of news did Daniel probably get in the meeting?",["Bad news","Good news","Boring news","No news"],1,"Clues: he came out smiling, called his wife and ordered a cake."],
["Why did he not greet his coworkers in the morning?",["He dislikes them","He was thinking about something else","He was in a hurry to leave","He was sick"],1,"He went “straight to his desk” and was checking the time: his mind was on something else."],
["Why did he call his wife immediately?",["To share the news","To ask for money","To cancel dinner","To complain about his manager"],0,"He was smiling after the meeting, so he probably wanted to share good news."],
["What can we infer about Daniel and his coworkers?",["They are rivals","He wants to share his happiness with them","He does not know them","They are his bosses"],1,"Ordering a cake “for the whole team” suggests a friendly relationship."]]},
{n:7,name:"Choose the best word",gaps:1,t:20,desc:"Read the text and choose the best word (A, B, C or D) for each numbered gap.",
title:"Learning English with Technology",
text:"Learning English is easier today than {1} before, thanks to technology. Students can download apps {2} help them practise vocabulary for just a few minutes a day. {3} listening to podcasts, they can also improve their pronunciation. {4} the lack of a teacher, many learners make great progress because they study every day. A good habit is to write new words in a notebook and {5} sentences with them. It is also useful to watch films in English with subtitles, {6} you can see how the words are written. If you make mistakes, do not {7} up! Mistakes are a natural part of learning. By the end of the year, you will {8} a big difference in your level. Remember that the key to success is to be {9} and patient. If you keep practising, you will be able to {10} your goals.",
items:[
[["never","ever","always","once"],1,"“Easier than ever before” is a fixed expression."],
[["who","which","what","whose"],1,"“Which” (or “that”) is the relative pronoun for things: apps."],
[["Besides","Beside","Despite","Instead"],0,"“Besides” means “in addition to”. “Beside” means “next to”."],
[["Although","Despite","Because","However"],1,"“Despite” is followed by a noun phrase (the lack of a teacher)."],
[["do","make","say","tell"],1,"The collocation is “make sentences”."],
[["so that","unless","although","whereas"],0,"“So that” expresses purpose: to be able to see the words."],
[["give","take","put","set"],0,"“Give up” = stop trying."],
[["look","notice","listen","hear"],1,"The collocation is “notice a difference”."],
[["consistence","consistently","consistent","consist"],2,"After “to be” we need an adjective, like “patient”: consistent."],
[["reach","arrive","come","go"],0,"The collocation is “reach your goals”."]]}
];
const L="ABCD",app=document.getElementById("app"),RK=[[27,"🏆 Grammar Legend"],[21,"🥇 Pro Player"],[15,"🥈 Rising Star"],[0,"🥉 Keep Practising"]];
let S,tm;
const tot=P.reduce((a,p)=>a+p.items.length,0);
P.forEach(p=>p.items=p.items.map((x,i)=>p.gaps?{q:"Gap "+(i+1),o:x[0],a:x[1],e:x[2]}:{q:x[0],o:x[1],a:x[2],e:x[3]}));

function home(){
app.innerHTML=`<div class="card"><span class="tag">Saber TyT · Parts 4, 5, 6, 7</span><h1>🎮 English Arena</h1><p>The Saber TyT English challenge. Four rounds, ${tot} questions, one champion!</p>
<ul><li>Each correct answer gives <b>100 points</b> plus up to <b>50 speed points</b>.</li><li>Answer 3 or more in a row for a <b>🔥 streak bonus (+25)</b>.</li><li>Watch the timer: when it ends, the answer counts as wrong.</li><li>After each answer you get the correct option and a short explanation.</li></ul>
<label class="mut" for="nm">Your nickname</label><input id="nm" maxlength="16" placeholder="e.g. Viviana">
<button class="btn" onclick="start()">Start the game</button></div>`;}
function start(){S={nm:(document.getElementById("nm").value||"").trim()||"Player",p:0,i:0,sc:0,st:0,ok:0,log:[]};intro();}
function intro(){const p=P[S.p];
app.innerHTML=`<div class="card"><span class="tag">Round ${S.p+1} of 4</span><h2>Part ${p.n}: ${p.name}</h2><p>${p.desc}</p><p class="mut">${p.items.length} ${p.gaps?"gaps":"questions"} · ${p.t} seconds each · Score: ${S.sc}</p><button class="btn" onclick="ask()">Start round</button></div>`;}
function body(p,cur,rev){
let h=`<h3>${p.title}</h3>`;
if(p.gaps){h+="<p>"+p.text.replace(/\{(\d+)\}/g,(m,k)=>{k=+k;
if(k<cur)return `<span class="filled">${p.items[k-1].o[p.items[k-1].a]}</span>`;
if(k===cur)return rev?`<span class="filled">${p.items[k-1].o[p.items[k-1].a]}</span>`:`<span class="gap">(${k}) ______</span>`;
return `<span class="fut">(${k}) ___</span>`;})+"</p>";}
else h+=p.text.split("\n").map(x=>`<p>${x}</p>`).join("");
return h;}
function ask(){const p=P[S.p],it=p.items[S.i];S.lock=0;S.left=p.t;
app.innerHTML=`<div class="hud"><span>Part ${p.n} · ${S.i+1}/${p.items.length}</span><span>⭐ <span id="sc">${S.sc}</span></span><span>🔥 ${S.st}</span><span>⏱ <span id="tl">${p.t}</span>s</span></div><div class="bar"><i id="bar"></i></div>
<div class="card txt">${body(p,S.i+1,0)}</div>
<div class="card"><b>${it.q}</b><div class="opts">${it.o.map((o,k)=>`<button class="opt" onclick="pick(${k})"><b>${L[k]}</b>${o}</button>`).join("")}</div><div id="fb"></div></div>`;
clearInterval(tm);const t0=Date.now();
tm=setInterval(()=>{S.left=Math.max(0,p.t-(Date.now()-t0)/1000);
document.getElementById("bar").style.width=(S.left/p.t*100)+"%";document.getElementById("tl").textContent=Math.ceil(S.left);
if(S.left<=0)pick(-1);},100);}
function pick(k){if(S.lock)return;S.lock=1;clearInterval(tm);
const p=P[S.p],it=p.items[S.i],c=k===it.a;let pts=0;
if(c){S.ok++;S.st++;pts=100+Math.round(50*S.left/p.t)+(S.st>=3?25:0);}else S.st=0;
S.sc+=pts;S.log.push({p:p.n,q:it.q,ans:L[it.a]+". "+it.o[it.a],e:it.e,c});
document.querySelectorAll(".opt").forEach((b,i)=>{b.disabled=true;if(i===it.a)b.classList.add("ok");else if(i===k)b.classList.add("bad");});
document.getElementById("sc").textContent=S.sc;
if(p.gaps)document.querySelector(".txt").innerHTML=body(p,S.i+1,1);
const last=S.i===p.items.length-1&&S.p===3;
document.getElementById("fb").innerHTML=`<div class="fb ${c?"ok":"bad"}"><b>${c?"✅ Correct! +"+pts:(k<0?"⏰ Time is up!":"❌ Not quite.")}</b><br>Answer: <b>${L[it.a]}</b>. ${it.e}</div><button class="btn" onclick="next()">${last?"See results":"Next"}</button>`;}
function next(){const p=P[S.p];S.i++;
if(S.i>=p.items.length){S.i=0;S.p++;if(S.p>=4)return end();return intro();}ask();}
function end(){
const rk=RK.find(r=>S.ok>=r[0])[1];let lb=[];
try{lb=JSON.parse(localStorage.getItem("ea_lb")||"[]");}catch(e){}
lb.push({n:S.nm,s:S.sc});lb.sort((a,b)=>b.s-a.s);lb=lb.slice(0,5);
try{localStorage.setItem("ea_lb",JSON.stringify(lb));}catch(e){}
const rv=P.map(p=>`<details><summary>Part ${p.n}: ${p.name}</summary>`+S.log.filter(l=>l.p===p.n).map(l=>`<div class="rv">${l.c?"✅":"❌"} <b>${l.q}</b> → ${l.ans}<br><span class="mut">${l.e}</span></div>`).join("")+"</details>").join("");
app.innerHTML=`<div class="card" style="text-align:center"><span class="tag">Game over</span><h1>${rk}</h1><p class="big">${S.sc} pts</p><p>${S.nm}, you answered <b>${S.ok} of ${tot}</b> correctly.</p></div>
<div class="card"><h2>🏅 Ranking (this device)</h2><ol>${lb.map(x=>`<li>${x.n}: <b>${x.s}</b></li>`).join("")}</ol></div>
<div class="card"><h2>📋 Answer key</h2>${rv}</div><button class="btn" onclick="home()">Play again</button>`;}
home();
