// DEMO ONLY: password is visible in source. Use a real auth provider for production.
const DEMO_PASSWORD = "MSC-demo-2026";
const KEY="mscWebsiteData";
const DEFAULT={
 articles:[
  {category:"PROCESS SAFETY",date:"EDUKASI K3",title:"Mengenal SIMOPS: Mengelola Risiko dari Aktivitas yang Berjalan Bersamaan",desc:"Ketika beberapa pekerjaan berlangsung pada waktu dan area yang berdekatan, koordinasi menjadi kunci untuk mencegah interaksi bahaya.",image:"https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80",url:"#"},
  {category:"OCCUPATIONAL SAFETY",date:"EDUKASI K3",title:"Hierarki Pengendalian Risiko: Memilih Pengendalian yang Efektif",desc:"Memahami urutan pengendalian risiko dari eliminasi hingga penggunaan alat pelindung diri.",image:"https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=80",url:"#"},
  {category:"SAFETY CULTURE",date:"EDUKASI K3",title:"Membangun Budaya Pelaporan Bahaya di Tempat Kerja",desc:"Pelaporan kondisi tidak aman dan tindakan tidak aman merupakan bagian penting dari proses pencegahan insiden.",image:"https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?auto=format&fit=crop&w=900&q=80",url:"#"}
 ],
 writings:[
  {category:"OPINI",date:"MSC CONTRIBUTOR",title:"Keselamatan Bukan Hanya Tentang Kepatuhan",desc:"Budaya keselamatan tumbuh ketika setiap orang merasa memiliki tanggung jawab untuk peduli dan bertindak.",author:"Redaksi MSC"},
  {category:"PRAKTIK K3",date:"MSC CONTRIBUTOR",title:"Membangun Komunikasi Bahaya yang Efektif",desc:"Komunikasi yang jelas, terbuka, dan tepat waktu membantu tim mengenali risiko sebelum pekerjaan dimulai.",author:"Redaksi MSC"}
 ],
 members:[],
 lessons:[
  {category:"LEARNING NOTE",title:"Hentikan pekerjaan ketika kondisi berubah",summary:"Perubahan kondisi lapangan dapat membuat pengendalian awal tidak lagi memadai. Lakukan penilaian ulang sebelum pekerjaan dilanjutkan.",takeaway:"Lakukan stop work, komunikasikan perubahan, dan tinjau ulang pengendalian risiko."},
  {category:"GOOD PRACTICE",title:"Pastikan briefing dipahami, bukan sekadar dilakukan",summary:"Toolbox meeting perlu memberi ruang bagi pekerja untuk bertanya, mengulang poin kritis, dan menyampaikan kondisi aktual.",takeaway:"Gunakan komunikasi dua arah dan pastikan pemahaman tim sebelum pekerjaan dimulai."}
 ],
 activities:[
  {date:"COMMUNITY PROGRAM",title:"Safety Awareness & Knowledge Sharing",image:"https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80"},
  {date:"COLLABORATION",title:"Diskusi dan Kolaborasi Praktisi K3",image:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80"},
  {date:"EDUCATION",title:"Kampanye Budaya Keselamatan",image:"https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80"}
 ],
 awards:[{title:"Dokumentasi Penghargaan MSC",year:"Galeri penghargaan",image:""},{title:"Sertifikat & Apresiasi",year:"Galeri kontribusi",image:""}],
 resources:[{title:"Panduan Identifikasi Bahaya dan Penilaian Risiko",type:"PDF • Materi edukasi",url:""},{title:"Materi Toolbox Meeting Keselamatan Kerja",type:"PDF • Materi edukasi",url:""},{title:"Checklist Inspeksi Keselamatan Kerja",type:"DOCX / PDF • Template",url:""}]
};
let activeTab="articles";
function read(){try{return {...DEFAULT,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch(e){return DEFAULT}}
function write(d){localStorage.setItem(KEY,JSON.stringify(d));}
function safe(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
const fields={
 articles:[["title","Judul artikel"],["category","Kategori"],["date","Label / tanggal"],["desc","Ringkasan"],["image","URL gambar"],["url","URL artikel"]],
 writings:[["title","Judul tulisan"],["category","Kategori"],["date","Label / tanggal"],["desc","Ringkasan tulisan"],["author","Penulis"]],
 members:[["name","Nama anggota"],["profession","Profesi"],["organization","Instansi"],["city","Domisili"]],
 lessons:[["title","Judul lesson learned"],["category","Kategori"],["summary","Ringkasan pembelajaran"],["takeaway","Poin pembelajaran utama"]],
 activities:[["title","Nama kegiatan"],["date","Label kegiatan"],["image","URL foto"]],
 awards:[["title","Nama penghargaan"],["year","Tahun / keterangan"],["image","URL gambar sertifikat"]],
 resources:[["title","Nama materi"],["type","Format / keterangan"],["url","URL file unduhan"]]
};
function refreshStats(){const d=read();document.getElementById("statArticles").textContent=d.articles.length;document.getElementById("statActivities").textContent=d.activities.length;document.getElementById("statAwards").textContent=d.awards.length;document.getElementById("statMembers").textContent=d.members.length;document.getElementById("statRegistrations").textContent=JSON.parse(localStorage.getItem("mscMemberships")||"[]").length;}
function showTab(tab){
 activeTab=tab;document.querySelectorAll(".admin-tabs button").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
 const panel=document.getElementById("editorPanel");
 if(tab==="registrations"){const m=JSON.parse(localStorage.getItem("mscMemberships")||"[]");panel.innerHTML=`<h2>Data pendaftar dari browser ini</h2><p style="font-size:11px;color:#71859a">Pendaftaran demo hanya tersimpan pada browser/perangkat tempat formulir dikirim.</p><table class="admin-table"><thead><tr><th>Nama</th><th>Email</th><th>WhatsApp</th><th>Profesi</th><th>Domisili</th></tr></thead><tbody>${m.map(x=>`<tr><td>${safe(x.name)}</td><td>${safe(x.email)}</td><td>${safe(x.phone)}</td><td>${safe(x.profession)}</td><td>${safe(x.city)}</td></tr>`).join("")||"<tr><td colspan='5'>Belum ada data pendaftar.</td></tr>"}</tbody></table><button class="btn btn-blue" id="exportMembers">Ekspor CSV</button>`;document.getElementById("exportMembers").onclick=exportMembers;return;}
 const d=read(),list=d[tab]||[],fs=fields[tab];const labels={articles:"artikel edukasi",writings:"tulisan",members:"profil anggota",lessons:"lesson learned",activities:"kegiatan",awards:"penghargaan",resources:"materi K3"};
 panel.innerHTML=`<h2>Kelola ${labels[tab]}</h2>${tab==="members"?"<p style='font-size:11px;color:#71859a'>Tambahkan hanya profil yang sudah mendapat persetujuan publikasi.</p>":""}<form id="itemForm" class="admin-form">${fs.map(([name,label])=>`<label class="${["desc","summary","takeaway"].includes(name)?"wide":""}">${label}${["desc","summary","takeaway"].includes(name)?`<textarea name="${name}" rows="3"></textarea>`:`<input name="${name}" ${["title","name"].includes(name)?"required":""} placeholder="${label}">`}</label>`).join("")}<div class="wide"><button class="btn btn-blue" type="submit">Tambah item +</button></div></form><h2 style="margin-top:30px">Item terpublikasi (${list.length})</h2><table class="admin-table"><thead><tr><th>Judul / Nama</th><th>Keterangan</th><th>Aksi</th></tr></thead><tbody>${list.map((x,i)=>`<tr><td>${safe(x.title||x.name)}</td><td>${safe(x.category||x.profession||x.date||x.type||x.year||"")}</td><td><button data-delete="${i}">Hapus</button></td></tr>`).join("")||"<tr><td colspan='3'>Belum ada item.</td></tr>"}</tbody></table>`;
 document.getElementById("itemForm").onsubmit=e=>{e.preventDefault();const item=Object.fromEntries(new FormData(e.target).entries());const data=read();data[tab].push(item);write(data);refreshStats();showTab(tab);};
 panel.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>{if(confirm("Hapus item ini?")){const data=read();data[tab].splice(Number(b.dataset.delete),1);write(data);refreshStats();showTab(tab);}});
}
function exportMembers(){const m=JSON.parse(localStorage.getItem("mscMemberships")||"[]");const cols=["name","email","phone","profession","city","reason","submittedAt"];const csv=[cols.join(","),...m.map(x=>cols.map(c=>`"${String(x[c]||"").replace(/"/g,'""')}"`).join(","))].join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="msc-pendaftar.csv";a.click();URL.revokeObjectURL(a.href);}
document.getElementById("loginBtn").onclick=()=>{if(document.getElementById("adminPassword").value===DEMO_PASSWORD){document.getElementById("loginPanel").classList.add("hidden");document.getElementById("dashboard").classList.remove("hidden");refreshStats();showTab("articles");}else document.getElementById("loginError").textContent="Kata sandi tidak sesuai.";};
document.querySelectorAll(".admin-tabs button").forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
