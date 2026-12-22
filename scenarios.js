window.CyberScenarios = (function(){
 const data=[
  {icon:"✉",title:"The urgent delivery alert",type:"SMS · Fictional example",message:"DELIVERY NOTICE: Your parcel is on hold. Pay a small redelivery fee now using this link or your parcel will be returned. [example link]",flags:["Unexpected request for payment","Pressure to act immediately","Link is not independently verified"],response:"Do not open the link or enter payment details. Check delivery status through the courier's official app or website using details you already trust."},
  {icon:"♙",title:"The account verification call",type:"Phone call · Fictional example",message:"A caller says they are from your bank's security team. They claim a suspicious transaction was detected and ask you to read out the OTP sent to your phone.",flags:["Caller identity is not verified","Request for a one-time password","Fear is used to pressure you"],response:"Never share an OTP. End the call and contact your bank using the number printed on your card or listed in its official app."},
  {icon:"▣",title:"The unexpected attachment",type:"Email · Fictional example",message:"Subject: Action required — updated invoice. The sender is unfamiliar and asks you to open an attached file to view the invoice.",flags:["Unexpected attachment","Unfamiliar sender","No independent reason to trust the file"],response:"Do not open the attachment. Verify the sender through a separate trusted channel and report the message if it is suspicious."},
  {icon:"◎",title:"The too-good-to-be-true offer",type:"Social media · Fictional example",message:"A new account promises a guaranteed expensive prize. It asks you to share personal details and pay a small 'processing charge' to claim it.",flags:["Guaranteed prize claim","Upfront fee to receive a reward","Request for personal information"],response:"Treat the offer as suspicious. Do not pay or share information. Check promotions only through the organisation's verified channels."}
 ];
 function render(){
  const list=document.getElementById("scenarioList");
  list.innerHTML="";
  data.forEach((s,i)=>{const b=document.createElement("button");b.className="scenario-item";b.innerHTML=`<span>${s.icon}</span><span><strong>${s.title}</strong><small>${s.type}</small></span>`;b.addEventListener("click",()=>show(i));list.appendChild(b);});
  show(0);
 }
 function show(i){
  [...document.querySelectorAll(".scenario-item")].forEach((b,j)=>b.classList.toggle("active",i===j));
  const s=data[i],el=document.getElementById("scenarioDetail");
  el.innerHTML=`<div class="mini-chip">${s.type.toUpperCase()}</div><h2>${s.title}</h2><div class="message-preview">${s.message}</div><strong style="font-size:10px">Warning signs to notice</strong><ul class="warning-list">${s.flags.map(x=>`<li>${x}</li>`).join("")}</ul><div class="safe-response"><strong>✓ Safer response</strong><br>${s.response}</div>`;
 }
 return {render};
})();