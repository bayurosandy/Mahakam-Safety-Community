const DEFAULT_DATA = {
  articles: [
    {category:"PROCESS SAFETY",date:"EDUKASI K3",title:"Mengenal SIMOPS: Mengelola Risiko dari Aktivitas yang Berjalan Bersamaan",desc:"Ketika beberapa pekerjaan berlangsung pada waktu dan area yang berdekatan, koordinasi menjadi kunci untuk mencegah interaksi bahaya.",image:"https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80",url:"#"},
    {category:"OCCUPATIONAL SAFETY",date:"EDUKASI K3",title:"Hierarki Pengendalian Risiko: Memilih Pengendalian yang Efektif",desc:"Memahami urutan pengendalian risiko dari eliminasi hingga penggunaan alat pelindung diri.",image:"https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=80",url:"#"},
    {category:"SAFETY CULTURE",date:"EDUKASI K3",title:"Membangun Budaya Pelaporan Bahaya di Tempat Kerja",desc:"Pelaporan kondisi tidak aman dan tindakan tidak aman merupakan bagian penting dari proses pencegahan insiden.",image:"https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?auto=format&fit=crop&w=900&q=80",url:"#"}
  ],
  writings: [
    {category:"OPINI",date:"MSC CONTRIBUTOR",title:"Keselamatan Bukan Hanya Tentang Kepatuhan",desc:"Budaya keselamatan tumbuh ketika setiap orang merasa memiliki tanggung jawab untuk peduli dan bertindak.",author:"Redaksi MSC"},
    {category:"PRAKTIK K3",date:"MSC CONTRIBUTOR",title:"Membangun Komunikasi Bahaya yang Efektif",desc:"Komunikasi yang jelas, terbuka, dan tepat waktu membantu tim mengenali risiko sebelum pekerjaan dimulai.",author:"Redaksi MSC"}
  ],
  members: [],
  lessons: [
    {category:"LEARNING NOTE",title:"Hentikan pekerjaan ketika kondisi berubah",summary:"Perubahan kondisi lapangan dapat membuat pengendalian awal tidak lagi memadai. Lakukan penilaian ulang sebelum pekerjaan dilanjutkan.",takeaway:"Lakukan stop work, komunikasikan perubahan, dan tinjau ulang pengendalian risiko."},
    {category:"GOOD PRACTICE",title:"Pastikan briefing dipahami, bukan sekadar dilakukan",summary:"Toolbox meeting perlu memberi ruang bagi pekerja untuk bertanya, mengulang poin kritis, dan menyampaikan kondisi aktual.",takeaway:"Gunakan komunikasi dua arah dan pastikan pemahaman tim sebelum pekerjaan dimulai."}
  ],
  activities: [
    {date:"COMMUNITY PROGRAM",title:"Safety Awareness & Knowledge Sharing",image:"https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80"},
    {date:"COLLABORATION",title:"Diskusi dan Kolaborasi Praktisi K3",image:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80"},
    {date:"EDUCATION",title:"Kampanye Budaya Keselamatan",image:"https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80"}
  ],
  awards: [
    {title:"Dokumentasi Penghargaan MSC",year:"Galeri penghargaan",image:""},
    {title:"Sertifikat & Apresiasi",year:"Galeri kontribusi",image:""}
  ],
  resources: [
    {title:"Panduan Identifikasi Bahaya dan Penilaian Risiko",type:"PDF • Materi edukasi",url:""},
    {title:"Materi Toolbox Meeting Keselamatan Kerja",type:"PDF • Materi edukasi",url:""},
    {title:"Checklist Inspeksi Keselamatan Kerja",type:"DOCX / PDF • Template",url:""}
  ]
};
const STORAGE_KEY = "mscWebsiteData";
function getData(){try{return {...DEFAULT_DATA,...JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}")}}catch(e){return DEFAULT_DATA}}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderSite(){
 const d=getData();
 const ag=document.getElementById("articleGrid");
 if(ag) ag.innerHTML=d.articles.map(a=>`<article class="article-card"><div class="article-image" style="background-image:url('${esc(a.image||"")}')"><span class="article-category">${esc(a.category)}</span></div><div class="article-body"><div class="article-meta">${esc(a.date)}</div><h3>${esc(a.title)}</h3><p>${esc(a.desc)}</p><a class="article-read" href="${esc(a.url||"#")}" target="${a.url&&a.url!=="#"?"_blank":"_self"}" rel="noopener">Baca selengkapnya ↗</a></div></article>`).join("");
 const wg=document.getElementById("writingGrid");
 if(wg) wg.innerHTML=d.writings.map(w=>`<article class="writing-card"><div class="writing-top"><span>${esc(w.category)}</span><span>✳</span></div><h3>${esc(w.title)}</h3><p>${esc(w.desc)}</p><div class="writing-byline">DITULIS OLEH <strong>${esc(w.author||"Kontributor MSC")}</strong> <span>${esc(w.date||"")}</span></div></article>`).join("");
 const mg=document.getElementById("memberGrid");
 if(mg){
   const drawMembers=(term="")=>{const list=d.members.filter(m=>(`${m.name} ${m.profession} ${m.city} ${m.organization}`).toLowerCase().includes(term.toLowerCase()));mg.innerHTML=list.length?list.map(m=>`<article class="member-card"><div class="member-avatar">${esc((m.name||"M").trim().charAt(0).toUpperCase())}</div><div><h3>${esc(m.name)}</h3><p>${esc(m.profession||"Anggota MSC")}</p><small>${esc([m.organization,m.city].filter(Boolean).join(" • "))}</small></div></article>`).join(""):`<div class="empty-directory"><strong>Direktori anggota sedang disiapkan.</strong><p>Belum ada profil anggota yang dipublikasikan. Pengelola dapat menambahkan profil setelah memperoleh persetujuan anggota.</p></div>`};
   drawMembers();const search=document.getElementById("memberSearch");if(search)search.addEventListener("input",()=>drawMembers(search.value));
 }
 const lg=document.getElementById("lessonGrid");
 if(lg) lg.innerHTML=d.lessons.map(l=>`<article class="lesson-card"><span class="lesson-category">${esc(l.category)}</span><h3>${esc(l.title)}</h3><p>${esc(l.summary)}</p><div class="lesson-takeaway"><strong>KEY LEARNING</strong><span>${esc(l.takeaway)}</span></div></article>`).join("");
 const act=document.getElementById("activityGrid");
 if(act) act.innerHTML=d.activities.map(a=>`<article class="activity-card" style="background-image:url('${esc(a.image||"")}')"><div class="activity-info"><span>${esc(a.date)}</span><h3>${esc(a.title)}</h3></div></article>`).join("");
 const aw=document.getElementById("awardGrid");
 if(aw) aw.innerHTML=d.awards.map(a=>`<article class="award-card"><div class="award-placeholder">${a.image?`<img src="${esc(a.image)}" alt="${esc(a.title)}" style="width:100%;height:155px;object-fit:cover">`:`<div><span>✧</span><small>MSC • RECOGNITION</small></div>`}</div><strong>${esc(a.title)}</strong><small>${esc(a.year)}</small></article>`).join("");
 const rs=document.getElementById("resourceList");
 if(rs) rs.innerHTML=d.resources.map(r=>`<div class="resource-item"><div class="resource-icon">↓</div><div><h3>${esc(r.title)}</h3><p>${esc(r.type)}</p></div>${r.url?`<a class="download-link" href="${esc(r.url)}" target="_blank" rel="noopener" download>DOWNLOAD ↗</a>`:`<span class="download-link" style="opacity:.5;cursor:not-allowed">SEGERA</span>`}</div>`).join("");
}

function renderCommunityAnalytics(){
 const industry=[
  ["Oil and Gas",20,29.0],["Pertambangan",17,24.6],["Galangan Kapal",7,10.1],["Konstruksi",6,8.7],["Lainnya",19,27.5]
 ];
 const positions=[["Officer",48,80.0],["Manager",6,10.0],["SPV",5,8.3],["Admin",1,1.7]];
 const draw=(id,rows,max)=>{const el=document.getElementById(id);if(!el)return;el.innerHTML=rows.map(([name,count,pct])=>`<div class="chart-row"><div class="chart-label"><span>${esc(name)}</span><strong>${pct.toFixed(1).replace(".",",")}% <small>(${count})</small></strong></div><div class="chart-track"><span style="width:${(pct/max*100).toFixed(2)}%"></span></div></div>`).join("");};
 draw("industryChart",industry,30);draw("positionChart",positions,80);
}

document.addEventListener("DOMContentLoaded",()=>{
 renderSite();
 renderCommunityAnalytics();
 const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
 const toggle=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");
 if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));}
 const form=document.getElementById("membershipForm");
 if(form)form.addEventListener("submit",e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form).entries());data.submittedAt=new Date().toISOString();const list=JSON.parse(localStorage.getItem("mscMemberships")||"[]");list.push(data);localStorage.setItem("mscMemberships",JSON.stringify(list));document.getElementById("formMessage").textContent="Terima kasih! Data demo tersimpan pada browser ini.";form.reset();});
});
