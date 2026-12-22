window.CyberQuiz = (function(){
 const questions = [
  {topic:"PHISHING",q:"You receive an unexpected message saying your account will be closed unless you click a link immediately. What should you do?",a:["Click quickly to avoid losing access","Reply with your login details","Open the official app or website independently to verify","Forward it to friends"],correct:2,why:"Urgency is a common social-engineering tactic. Verify through a trusted route instead of using the message link."},
  {topic:"PASSWORDS",q:"Which is the safest password habit?",a:["Reuse one memorable password everywhere","Use a unique, long password for each account","Share passwords with a close friend","Use your birthday"],correct:1,why:"Unique passwords limit the impact if one service is compromised. A password manager can help manage them."},
  {topic:"MULTI-FACTOR AUTHENTICATION",q:"What does multi-factor authentication (MFA) add?",a:["A second form of verification","A faster internet connection","Automatic removal of all malware","Unlimited cloud storage"],correct:0,why:"MFA asks for another proof of identity in addition to a password, making account access harder for attackers."},
  {topic:"PUBLIC WI-FI",q:"When using public Wi-Fi, which action is a safer choice?",a:["Access sensitive accounts on any pop-up network","Disable all device security","Avoid sensitive transactions on untrusted networks and use trusted connections","Share files with everyone nearby"],correct:2,why:"Unknown networks can expose you to risks. Prefer trusted networks and avoid sensitive activity when the connection is uncertain."},
  {topic:"SOFTWARE UPDATES",q:"Why should you install software and operating-system updates?",a:["They only change wallpaper","They can fix security weaknesses and bugs","They make passwords public","They remove the need for backups"],correct:1,why:"Updates often include patches for known vulnerabilities. Install them from official settings or sources."},
  {topic:"SOCIAL ENGINEERING",q:"A caller claims to be support staff and asks for your one-time password. What is the safest response?",a:["Read it out to prove your identity","Send a screenshot of the code","End the interaction and contact the organisation using an official number","Ask them to call your friend"],correct:2,why:"Legitimate support should not need you to disclose a one-time verification code. Never share OTPs."},
  {topic:"BACKUPS",q:"What is a useful way to reduce the impact of ransomware or device failure?",a:["Keep a separate, regularly updated backup","Store the only copy on the same device","Turn off all updates","Share your backup password publicly"],correct:0,why:"A separate backup can help recover important files. Keep it protected and check that recovery works."},
  {topic:"PRIVACY",q:"Before installing an app, what should you review?",a:["Only its icon colour","Permissions, developer, reviews and privacy information","How many emojis it uses","Whether it asks for every possible permission"],correct:1,why:"Check whether the developer is trustworthy and whether requested permissions make sense for the app's purpose."},
  {topic:"SAFE BROWSING",q:"A website address looks almost identical to a familiar brand but has a misspelling. What should you do?",a:["Enter details because the logo looks right","Ignore the address bar","Avoid entering information and navigate using a known official address","Download its security tool"],correct:2,why:"Lookalike domains can impersonate trusted services. Use a saved bookmark or type the known official address yourself."},
  {topic:"INCIDENT RESPONSE",q:"You think you entered your password on a fake website. What should you do first?",a:["Wait and see if anything happens","Use the official service to change the password and secure the account","Post the password online to warn others","Reuse the password on a new account"],correct:1,why:"Act quickly through the official service, change the affected password, review account activity and enable MFA."}
 ];
 let index=0,score=0,answered=false;
 const $=id=>document.getElementById(id);
 function start(){index=0;score=0;$("quizStart").classList.add("hidden");$("quizResult").classList.add("hidden");$("quizPlay").classList.remove("hidden");render();}
 function render(){
  const item=questions[index];answered=false;
  $("questionCounter").textContent=`QUESTION ${index+1} OF ${questions.length}`;
  $("quizScoreLive").textContent=`${score} POINTS`;
  $("quizProgressBar").style.width=`${index/questions.length*100}%`;
  $("questionTopic").textContent=item.topic;$("questionText").textContent=item.q;
  $("answerStatus").textContent="Select one answer to continue.";
  $("nextQuestion").disabled=true;$("nextQuestion").textContent=index===questions.length-1?"See results →":"Next question →";
  $("answerFeedback").classList.add("hidden");$("answerList").innerHTML="";
  item.a.forEach((answer,i)=>{
   const btn=document.createElement("button");btn.className="answer-option";
   btn.innerHTML=`<span class="option-key">${String.fromCharCode(65+i)}</span><span></span>`;
   btn.querySelector("span:last-child").textContent=answer;
   btn.addEventListener("click",()=>choose(i));$("answerList").appendChild(btn);
  });
 }
 function choose(choice){
  if(answered)return;answered=true;const item=questions[index];const buttons=[...$("answerList").children];
  buttons.forEach((b,i)=>{b.disabled=true;if(i===item.correct)b.classList.add("correct");else if(i===choice)b.classList.add("wrong");});
  if(choice===item.correct)score+=10;
  $("quizScoreLive").textContent=`${score} POINTS`;
  $("answerStatus").textContent=choice===item.correct?"Good work — that's the safest choice.":"Review the explanation and keep learning.";
  $("answerFeedback").innerHTML=`<strong>${choice===item.correct?"✓ Correct answer":"↗ Learning moment"}</strong>${item.why}`;
  $("answerFeedback").classList.remove("hidden");$("nextQuestion").disabled=false;
 }
 function next(){if(!answered)return;if(index<questions.length-1){index++;render();}else finish();}
 function finish(){
  $("quizPlay").classList.add("hidden");$("quizResult").classList.remove("hidden");
  CyberStore.addQuiz(score);
  const title=score>=80?"Excellent cyber awareness!":score>=50?"Good progress — keep practising.":"A great start to safer digital habits.";
  $("quizResult").innerHTML=`<div class="quiz-emblem">✦</div><div class="mini-chip">QUIZ COMPLETED</div><div class="result-score">${score}/100</div><h2>${title}</h2><p>You answered ${score/10} out of 10 questions correctly. Review the learning centre to strengthen the topics you found challenging.</p><button class="primary-btn" id="retryQuiz">Try again <span>↻</span></button> <button class="secondary-btn" id="backDashboard">Dashboard</button>`;
  $("retryQuiz").addEventListener("click",start);$("backDashboard").addEventListener("click",()=>document.querySelector('[data-view="dashboard"]').click());
  if(window.refreshDashboard)refreshDashboard();
 }
 return {start,next};
})();