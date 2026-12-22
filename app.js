const lessons=[
 {id:"phishing",icon:"✉",title:"Phishing & suspicious messages",desc:"Learn how fake emails, texts and websites try to trick people into revealing information.",body:"Phishing is a form of social engineering in which an attacker impersonates a trusted person or organisation to persuade someone to reveal information, click a harmful link or take an unsafe action. Warning signs can include unexpected requests, urgent language, unusual sender addresses, mismatched website domains and requests for passwords or OTPs. Do not use links in unexpected messages. Verify the request using a separate, trusted channel and report suspicious messages through the relevant service."},
 {id:"passwords",icon:"♙",title:"Password security",desc:"Understand unique passwords, passphrases, password managers and multi-factor authentication.",body:"A strong account-protection approach uses long, unique passwords or passphrases for each service. Avoid predictable personal details and password reuse. A reputable password manager can generate and store unique credentials. Enable multi-factor authentication wherever available, and never share passwords or one-time verification codes. If you suspect a password has been exposed, change it through the official service and review account activity."},
 {id:"malware",icon:"⌘",title:"Malware & ransomware",desc:"Discover common malicious software risks and practical ways to reduce exposure.",body:"Malware is software designed to perform unwanted or harmful actions. Ransomware is a type of malware that can make files unavailable and demand payment. Reduce risk by installing software only from trusted sources, keeping devices updated, using reputable security tools, avoiding unexpected attachments and maintaining separate backups. If a device may be infected, stop using it for sensitive activity and seek help from a trusted IT professional."},
 {id:"social",icon:"◉",title:"Social engineering",desc:"Recognise manipulation tactics that exploit trust, urgency, fear or curiosity.",body:"Social engineering manipulates people into revealing information or performing actions. A message or caller may pretend to be a bank, colleague, delivery service or technical support team. Be cautious when someone pressures you, asks for secrecy, requests an OTP or tells you to bypass normal procedures. Pause, verify their identity independently and follow official reporting procedures."},
 {id:"privacy",icon:"◇",title:"Privacy & personal data",desc:"Make informed choices about app permissions, sharing and account privacy.",body:"Personal data can include contact details, location, photographs, account information and browsing activity. Share only what is necessary. Review privacy settings and app permissions, check the developer before installing an app and think carefully before posting information publicly. Use secure screen locks and avoid sharing sensitive details in public forums or with unverified contacts."},
 {id:"browsing",icon:"◎",title:"Safe browsing & networks",desc:"Learn to check websites, use trusted connections and keep devices updated.",body:"Before entering information, check the full website address and make sure the domain is the one you intended to visit. HTTPS encrypts a connection but does not prove that a website itself is trustworthy. Avoid unexpected downloads and pop-ups. On public Wi-Fi, avoid sensitive transactions when the network is untrusted. Keep your browser, operating system and applications updated."}
];
const tasks=[
 ["mfa","Enable multi-factor authentication","Turn on MFA for your important accounts."],
 ["updates","Install software updates","Keep your operating system, browser and apps current."],
 ["privacy","Review app permissions","Remove permissions that are not needed."],
 ["backup","Check your backups","Keep an up-to-date copy of important files."],
 ["passwords","Use unique passwords","Avoid reusing the same password across accounts."],
 ["links","Verify before clicking","Check unexpected messages through trusted channels."]
];
const $=id=>document.getElementById(id);
function navigate(view){
 document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===view));
 document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 const names={dashboard:"Overview",learn:"Learning centre",quiz:"Knowledge quiz",scenarios:"Spot the threat",password:"Password safety",checklist:"Safety checklist"};
 $("pageName").textContent=names[view]||"Overview";$("sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});
}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
function openLesson(id){
 const item=lessons.find(x=>x.id===id);if(!item)return;
 CyberStore.completeLesson(id);refreshDashboard();
 const overlay=document.createElement("div");overlay.className="modal-backdrop";
 overlay.innerHTML=`<article class="lesson-modal"><button class="modal-close" aria-label="Close">×</button><div class="lesson-icon">${item.icon}</div><div class="mini-chip">CYBERSECURITY GUIDE</div><h2>${item.title}</h2><p>${item.body}</p><div class="safe-response"><strong>Key takeaway</strong><br>Pause, verify and use trusted sources whenever something feels unusual.</div><button class="primary-btn modal-done">Got it <span>✓</span></button></article>`;
 document.body.appendChild(overlay);const close=()=>overlay.remove();overlay.querySelector(".modal-close").onclick=close;overlay.querySelector(".modal-done").onclick=()=>{close();toast("Lesson marked as explored.");};overlay.addEventListener("click",e=>{if(e.target===overlay)close();});
}
function renderLessons(){
 $("lessonGrid").innerHTML="";$("dashboardTopics").innerHTML="";
 lessons.forEach(l=>{
  const card=document.createElement("article");card.className="lesson-card";card.innerHTML=`<div class="lesson-icon">${l.icon}</div><div class="lesson-body"><h3>${l.title}</h3><p>${l.desc}</p><button type="button">Explore topic →</button></div>`;
  card.querySelector("button").onclick=()=>openLesson(l.id);$("lessonGrid").appendChild(card);
  const mini=document.createElement("article");mini.className="topic-card";mini.innerHTML=`<div class="topic-icon">${l.icon}</div><div><strong>${l.title}</strong><small>Explore guide →</small></div>`;mini.onclick=()=>{navigate("learn");openLesson(l.id);};$("dashboardTopics").appendChild(mini);
 });
}
function renderChecklist(){
 const saved=CyberStore.get().checklist;$("checklistItems").innerHTML="";
 tasks.forEach(([id,title,desc])=>{const row=document.createElement("label");row.className="checklist-item";row.innerHTML=`<input type="checkbox" ${saved.includes(id)?"checked":""}><span><strong>${title}</strong><small>${desc}</small></span>`;row.querySelector("input").addEventListener("change",e=>{CyberStore.toggleTask(id,e.target.checked);refreshDashboard();renderChecklist();});$("checklistItems").appendChild(row);});
 updateChecklist();
}
function updateChecklist(){const n=CyberStore.get().checklist.length;$("checklistCount").textContent=`${n} OF 6 DONE`;$("checklistBar").style.width=`${n/6*100}%`;}
function refreshDashboard(){
 const s=CyberStore.get(),tasksDone=s.checklist.length,lessonsDone=s.lessons.length;
 $("pointsStat").textContent=s.points;$("quizStat").textContent=s.quizzes;$("lessonStat").textContent=lessonsDone;$("taskStat").textContent=`${tasksDone}/6`;
 $("progressLessons").textContent=`${lessonsDone} / 6`;$("progressTasks").textContent=`${tasksDone} / 6`;$("progressQuizzes").textContent=s.quizzes;
 const percent=Math.round((lessonsDone+tasksDone)/12*100);$("progressPercent").textContent=`${percent}%`;$("progressRing").style.background=`conic-gradient(var(--blue) ${percent*3.6}deg,#24324b 0deg)`;
}
function checkPassword(){
 const p=$("passwordInput").value;const bars=[...document.querySelectorAll(".strength-bars i")],label=$("strengthLabel"),feedback=$("passwordFeedback");
 bars.forEach(b=>b.className="");if(!p){label.textContent="Not checked";feedback.textContent="Enter a test password to see general guidance.";return;}
 let score=0;if(p.length>=12)score++;if(p.length>=16)score++;if(/[a-z]/.test(p)&&/[A-Z]/.test(p))score++;if(/\d/.test(p))score++;if(/[^A-Za-z0-9]/.test(p))score++;
 const level=p.length<8||score<=1?0:score<=2?1:score<=3?2:3;
 const labels=["Weak","Fair","Good","Strong"],colors=["#ff6b83","#f0ae55","#68b8ff","#45d59a"];
 label.textContent=labels[level];label.style.color=colors[level];bars.forEach((b,i)=>{if(i<=level){b.classList.add("on");b.style.background=colors[level];}});
 const notes=[];if(p.length<12)notes.push("try a longer passphrase");if(!/[A-Z]/.test(p)||!/[a-z]/.test(p))notes.push("consider varied letter case");if(!/\d/.test(p))notes.push("consider adding numbers");if(!/[^A-Za-z0-9]/.test(p))notes.push("consider using separators or symbols");
 feedback.textContent=level===3?"This sample meets several useful length and variety signals. Make sure it is unique and not based on predictable information.":`For improvement, ${notes.join(", ")||"make it longer and unique"}. Avoid predictable patterns and never reuse it.`;
}
document.addEventListener("DOMContentLoaded",()=>{
 renderLessons();renderChecklist();refreshDashboard();CyberScenarios.render();
 document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.view)));
 document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));
 $("startQuiz").addEventListener("click",CyberQuiz.start);$("nextQuestion").addEventListener("click",CyberQuiz.next);
 $("mobileMenu").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
 $("passwordInput").addEventListener("input",checkPassword);
 $("togglePassword").addEventListener("click",()=>{const input=$("passwordInput");input.type=input.type==="password"?"text":"password";$("togglePassword").textContent=input.type==="password"?"Show":"Hide";});
 $("resetChecklist").addEventListener("click",()=>{if(confirm("Reset all checklist items?")){CyberStore.resetTasks();renderChecklist();refreshDashboard();toast("Checklist reset.");}});
});
window.refreshDashboard=refreshDashboard;