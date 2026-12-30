const s=["SaaS: Google Docs","DBaaS: Cloud Firestore","Cloud storage: Google Drive"];let i=0;
document.getElementById("btn").onclick=()=>{document.getElementById("out").textContent=s[i++%s.length]};
