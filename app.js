const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const OLABS_URL = "https://www.olabs.edu.in/?sub=73&brch=7&sim=423&cnt=1";
const storageKey = "equilab_student_work_v1";
let saved = {};
try { saved = JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch { saved = {}; }
let currentStep = 0, currentQuestion = 0, answers = {}, submitted = false;

const stepTemplates = [
`<h2>Identitas dan tujuan pembelajaran</h2><p class="intro">Isi identitas terlebih dahulu. Setelah itu, pahami tujuan kegiatan sebelum melakukan simulasi.</p>
<div class="field-grid"><div class="field"><label>Nama siswa</label><input data-save="name" placeholder="Tulis nama lengkap" value="${esc(saved.name||"")}"></div><div class="field"><label>Kelas</label><input data-save="class" placeholder="Contoh: XI IPA 1" value="${esc(saved.class||"")}"></div><div class="field"><label>Kelompok</label><input data-save="group" placeholder="Nomor / nama kelompok" value="${esc(saved.group||"")}"></div><div class="field"><label>Tanggal kegiatan</label><input data-save="date" type="date" value="${esc(saved.date||"")}"></div></div>
<div class="info-box"><strong>Tujuan kegiatan:</strong> Setelah mengikuti kegiatan, siswa diharapkan mampu menjelaskan pergeseran kesetimbangan ion ferri dan ion tiosianat serta menghubungkan perubahan yang diamati dengan gambaran partikel dan persamaan kimia.</div>
<div class="task-card"><h3>Persamaan reaksi kesetimbangan</h3><p>Perhatikan reaksi berikut sebagai dasar kegiatan.</p><div class="equation"><span>Fe³⁺(aq)</span><b>+</b><span>SCN⁻(aq)</span><b class="equilibrium">⇌</b><span class="product">FeSCN²⁺(aq)</span></div></div>
<div class="field"><label>Apa yang sudah kamu ketahui tentang kesetimbangan kimia?</label><textarea data-save="prior" placeholder="Tuliskan pengetahuan awalmu...">${esc(saved.prior||"")}</textarea></div>`,
`<h2>Predict — Buat prediksimu</h2><p class="intro">Sebelum menjalankan simulator OLabs, pikirkan apa yang akan terjadi jika konsentrasi salah satu ion diubah. Prediksi berdasarkan prinsip pergeseran kesetimbangan.</p>
<div class="info-box"><strong>Ingat:</strong> tuliskan prediksi terlebih dahulu. Jangan mengubah jawaban ini setelah melihat hasil simulasi; kamu akan membandingkannya pada bagian Explain.</div>
${predictCard("predFe","1. Jika larutan ditambahkan FeCl₃ (menambah ion Fe³⁺), bagaimana perubahan warna larutan yang kamu prediksi?","Warna merah semakin pekat","Warna merah memudar","Tidak ada perubahan warna","predFe")}
${predictCard("predScn","2. Jika larutan ditambahkan KCNS (menambah ion SCN⁻), ke arah mana kesetimbangan diprediksi bergeser?","Ke kanan, membentuk lebih banyak kompleks FeSCN²⁺","Ke kiri, membentuk lebih banyak Fe³⁺ dan SCN⁻","Tidak bergeser","predScn")}
<div class="field"><label>3. Jelaskan alasan dari salah satu prediksimu.</label><textarea data-save="predictReason" placeholder="Menurut saya, perubahan tersebut terjadi karena...">${esc(saved.predictReason||"")}</textarea></div>`,
`<h2>Observe — Amati hasil simulasi</h2><p class="intro">Buka praktikum OLabs pada tab baru. Ikuti prosedur di OLabs dan catat perubahan yang benar-benar kamu amati. Kembali ke halaman ini untuk mengisi tabel.</p>
<div class="olabs-link-card"><div><b>🔬 Simulasi OLabs: Ion Ferri dan Ion Tiosianat</b><p>Gunakan simulator asli untuk melakukan pengamatan.</p></div><a class="btn btn-primary" href="${OLABS_URL}" target="_blank" rel="noopener">Buka OLabs ↗</a></div>
<div class="info-box"><strong>Petunjuk:</strong> gunakan tab Teori dan Prosedur di OLabs sebagai panduan. Amati tab Simulator. Catat perubahan warna yang ditampilkan pada setiap perlakuan. Jika ada perlakuan yang tidak kamu lakukan, tulis “tidak dilakukan”.</div>
<table class="obs-table"><thead><tr><th>Perlakuan</th><th>Warna / hasil yang diamati</th><th>Catatan</th></tr></thead><tbody>
<tr><td>Larutan awal / kontrol</td><td><input data-save="obs0" placeholder="Warna awal..."></td><td><input data-save="note0" placeholder="Catatan..."></td></tr>
<tr><td>Penambahan FeCl₃</td><td><input data-save="obs1" placeholder="Perubahan warna..."></td><td><input data-save="note1" placeholder="Catatan..."></td></tr>
<tr><td>Penambahan KCNS</td><td><input data-save="obs2" placeholder="Perubahan warna..."></td><td><input data-save="note2" placeholder="Catatan..."></td></tr>
<tr><td>Penambahan KCl / perlakuan lain pada OLabs</td><td><input data-save="obs3" placeholder="Sesuai hasil OLabs..."></td><td><input data-save="note3" placeholder="Catatan..."></td></tr>
</tbody></table>
<div class="field"><label>Apakah hasil pengamatanmu sesuai dengan prediksi? Jelaskan singkat.</label><textarea data-save="observeCompare" placeholder="Hasil pengamatan menunjukkan bahwa...">${esc(saved.observeCompare||"")}</textarea></div>`,
`<h2>Explain — Hubungkan tiga level representasi</h2><p class="intro">Gunakan data hasil pengamatanmu untuk menjelaskan fenomena pada tiga level representasi kimia. Ketiganya saling berkaitan dan menjelaskan fenomena yang sama.</p>
<div class="explain-focus"><div class="explain-focus-icon">🔬</div><div><b>Amati fenomena yang sama dari tiga sudut pandang</b><p>Mulai dari warna larutan yang terlihat, lanjutkan ke model partikel yang tidak terlihat langsung, lalu tuliskan dengan persamaan kimia.</p></div></div>
<div class="representation-grid explain-representation-grid">
<div class="representation-card rep-macro"><div class="rep-visual macro-mini"><span class="mini-tube"></span><span class="mini-eye">👁️</span></div><b>1. Makroskopik · Terlihat langsung</b><p>Warna larutan sebelum dan sesudah perlakuan. Catat apakah warna merah menjadi lebih pekat, memudar, atau relatif tetap.</p><small>Fokus: bukti pengamatan nyata.</small></div>
<div class="representation-card rep-sub"><div class="rep-visual"><div class="particle-row"><i class="particle fe"></i><i class="particle scn"></i><i class="particle complex"></i><i class="particle fe"></i></div></div><b>2. Submikroskopik · Model partikel</b><p>Jelaskan perubahan relatif ion Fe³⁺, SCN⁻, dan kompleks FeSCN²⁺ serta bagaimana partikel terus bergerak dan bereaksi.</p><small>Fokus: penjelasan pada tingkat partikel.</small></div>
<div class="representation-card rep-symbol"><div class="rep-visual" style="font-weight:800;color:#7259cf;font-size:17px">Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺</div><b>3. Simbolik · Bahasa kimia</b><p>Tuliskan persamaan reaksi, arah reaksi netto, dan hubungan Qc dengan Kc setelah gangguan.</p><small>Fokus: persamaan dan notasi kimia.</small></div>
</div>
<div class="field"><label>A. Makroskopik — Jelaskan perubahan warna yang benar-benar kamu amati.</label><textarea data-save="exMacro" placeholder="Secara makroskopik, warna larutan setelah perlakuan...">${esc(saved.exMacro||"")}</textarea></div>
<div class="field"><label>B. Submikroskopik — Jelaskan apa yang terjadi pada partikel Fe³⁺, SCN⁻, dan FeSCN²⁺.</label><textarea data-save="exSub" placeholder="Pada tingkat partikel, jumlah relatif...">${esc(saved.exSub||"")}</textarea></div>
<div class="field"><label>C. Simbolik — Tuliskan persamaan reaksi dan jelaskan arah pergeseran berdasarkan perubahan konsentrasi.</label><textarea data-save="exSymbol" placeholder="Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq). Setelah...">${esc(saved.exSymbol||"")}</textarea></div>
<div class="info-box"><strong>Pengingat simbolik:</strong> Kc = [FeSCN²⁺] / ([Fe³⁺][SCN⁻]). Kc berlaku pada suhu tertentu. Setelah konsentrasi diubah, Qc dapat berubah sesaat; sistem kemudian bereaksi hingga Qc kembali sama dengan Kc.</div>
<div class="field"><label>D. Hubungkan ketiga representasi: bagaimana perubahan warna, perubahan partikel, dan persamaan reaksi saling menjelaskan?</label><textarea data-save="linkThree" placeholder="Warna larutan menunjukkan..., pada tingkat partikel..., hal ini dituliskan...">${esc(saved.linkThree||"")}</textarea></div>
<div class="explain-simulator">
  <div class="explain-simulator-head"><span class="eyebrow dark">VISUALISASI SETELAH EXPLAIN</span><h3>Gerakkan model berdasarkan perlakuan yang kamu analisis</h3><p>Setelah mengisi empat jawaban Explain, pilih perlakuan yang kamu amati. Tekan tombol untuk melihat perubahan makroskopik, submikroskopik, dan simbolik secara berurutan.</p></div>
  <div class="control-strip"><label for="exVisualCondition">Perlakuan yang dianalisis</label><select id="exVisualCondition"><option value="fe">Penambahan Fe³⁺ (FeCl₃)</option><option value="scn">Penambahan SCN⁻ (KCNS)</option><option value="remove">Pengurangan Fe³⁺ atau SCN⁻</option></select><button type="button" class="btn btn-primary" id="runExplainVisual">▶ Tampilkan pergerakan</button></div>
  <div class="explain-progress" id="explainProgress"><span class="active">1. Warna larutan</span><i>→</i><span>2. Gerak partikel</span><i>→</i><span>3. Persamaan reaksi</span></div>
  <div class="explain-visual-grid" id="explainVisualGrid" aria-live="polite">
    <article class="explain-visual-card macro-result"><small>MAKROSKOPIK</small><div class="result-tube" id="exResultTube"><i></i></div><b id="exMacroResult">Warna awal</b><p id="exMacroDetail">Amati perubahan intensitas warna larutan.</p></article>
    <article class="explain-visual-card sub-result"><small>SUBMIKROSKOPIK</small><div class="result-particles" id="exResultParticles"><span class="rp fe"></span><span class="rp fe"></span><span class="rp scn"></span><span class="rp scn"></span><span class="rp complex"></span><span class="rp complex"></span></div><b id="exSubResult">Partikel pada keadaan awal</b><p id="exSubDetail">Partikel bergerak dan dapat membentuk atau menguraikan kompleks.</p></article>
    <article class="explain-visual-card symbol-result"><small>SIMBOLIK</small><div class="result-equation" id="exResultEquation">Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺</div><b id="exSymbolResult">Laju maju = laju balik</b><p id="exSymbolDetail">Qc = Kc pada keadaan setimbang.</p></article>
  </div>
  <div class="explain-conclusion" id="explainConclusion">Lengkapi jawaban Explain, lalu jalankan visualisasi untuk melihat bagaimana ketiga representasi saling terhubung.</div>
</div>`, 
`<h2>Kesimpulan dan refleksi</h2><p class="intro">Rangkum hasil kegiatanmu. Kesimpulan harus didukung oleh hasil pengamatan, bukan hanya mengulang teori.</p>
<div class="field"><label>1. Tuliskan kesimpulan tentang pengaruh perubahan konsentrasi terhadap kesetimbangan Fe³⁺ dan SCN⁻.</label><textarea data-save="conclusion" placeholder="Berdasarkan praktikum, dapat disimpulkan bahwa...">${esc(saved.conclusion||"")}</textarea></div>
<div class="field"><label>2. Bagian mana dari kegiatan ini yang paling membantumu memahami hubungan tiga level representasi?</label><textarea data-save="reflection" placeholder="Bagian yang paling membantu adalah...">${esc(saved.reflection||"")}</textarea></div>
<div class="field"><label>3. Hal apa yang masih ingin kamu tanyakan atau pelajari lebih lanjut?</label><textarea data-save="question" placeholder="Saya masih ingin mengetahui...">${esc(saved.question||"")}</textarea></div>
<div class="info-box"><strong>Selesai!</strong> Periksa kembali jawabanmu. Kamu dapat mencetak E-LKM sebagai PDF melalui tombol “Cetak / Simpan PDF” di bawah.</div>
<button class="btn btn-outline" id="printLkpd">▤ Cetak / Simpan E-LKM sebagai PDF</button>`
];

function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function predictCard(id,title,...args){const key=args.pop();return `<div class="task-card"><h3>${title}</h3><div class="choice-row">${args.map((v,i)=>`<button class="choice ${saved[key]===String(i)?"selected":""}" data-choice="${key}" data-value="${i}">${v}</button>`).join("")}</div></div>`;}
function persist(key,value){saved[key]=value;localStorage.setItem(storageKey,JSON.stringify(saved));updateProgress();}
function renderStep(){
  $("#stepContent").innerHTML=`<div class="step-content">${stepTemplates[currentStep]}</div>`;
  $("#stepTag").textContent=`BAGIAN 0${currentStep+1} / 05`;
  $$(".step-tab").forEach((b,i)=>b.classList.toggle("active",i===currentStep));
  $("#prevStep").disabled=currentStep===0;
  $("#nextStep").innerHTML=currentStep===4?'Selesai & cetak <span>✓</span>':'Lanjutkan <span>→</span>';
  $$("[data-save]").forEach(el=>{const k=el.dataset.save;if(saved[k]!==undefined)el.value=saved[k];el.addEventListener("input",()=>persist(k,el.value));});
  $$("[data-choice]").forEach(btn=>btn.addEventListener("click",()=>{const k=btn.dataset.choice;persist(k,btn.dataset.value);$$(`[data-choice="${k}"]`).forEach(x=>x.classList.toggle("selected",x===btn));}));
  const explainRun=$("#runExplainVisual");
  if(explainRun){
    const required=["exMacro","exSub","exSymbol","linkThree"];
    const updateExplainReady=()=>{const ready=required.every(k=>String(saved[k]||"").trim().length>0);explainRun.disabled=!ready;explainRun.title=ready?"Tampilkan visualisasi dari penjelasanmu":"Isi dahulu keempat jawaban Explain";};
    $$('[data-save="exMacro"],[data-save="exSub"],[data-save="exSymbol"],[data-save="linkThree"]').forEach(el=>el.addEventListener("input",updateExplainReady));
    updateExplainReady();
    explainRun.addEventListener("click",()=>runExplainVisualization($("#exVisualCondition").value));
  }
  const print=$("#printLkpd");if(print)print.addEventListener("click",()=>window.print());
  updateProgress();
}
function updateProgress(){
  const keys=["name","class","date","prior","predFe","predScn","predictReason","obs0","obs1","obs2","observeCompare","exMacro","exSub","exSymbol","linkThree","conclusion","reflection"];
  const count=keys.filter(k=>String(saved[k]||"").trim().length>0).length;
  const pct=Math.round(count/keys.length*100);
  $("#progressPercent").textContent=pct+"%";
  $("#progressRing").style.background=`conic-gradient(#5d77e8 ${pct*3.6}deg,#e8edf7 0deg)`;
  $("#progressText").textContent=`${count} dari ${keys.length} isian terisi`;
}
$("#nextStep").addEventListener("click",()=>{if(currentStep<4){currentStep++;renderStep();}else{window.print();toast("E-LKM siap dicetak atau disimpan sebagai PDF.");}});
$("#prevStep").addEventListener("click",()=>{if(currentStep>0){currentStep--;renderStep();}});
$$(".step-tab").forEach(b=>b.addEventListener("click",()=>{currentStep=Number(b.dataset.step);renderStep();}));

const questions=[
{q:"Pada sistem Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq), spesies yang menghasilkan warna merah adalah ...",o:["Ion Fe³⁺ bebas","Ion SCN⁻ bebas","Kompleks FeSCN²⁺","Ion K⁺"],a:2,e:"Kompleks FeSCN²⁺ merupakan spesies kompleks berwarna merah."},
{q:"Penambahan FeCl₃ ke dalam sistem kesetimbangan menambah konsentrasi ...",o:["Fe³⁺","SCN⁻","FeSCN²⁺ secara langsung","H₂O"],a:0,e:"FeCl₃ merupakan sumber ion Fe³⁺ dalam larutan."},
{q:"Menurut asas Le Chatelier, penambahan Fe³⁺ pada sistem tersebut cenderung menggeser kesetimbangan ke ...",o:["Kiri","Kanan","Tidak berubah dalam semua kondisi","Arah yang tidak dapat diprediksi"],a:1,e:"Sistem cenderung mengonsumsi sebagian Fe³⁺ yang ditambahkan dengan membentuk lebih banyak produk."},
{q:"Jika jumlah kompleks FeSCN²⁺ bertambah, perubahan makroskopik yang umumnya diharapkan adalah ...",o:["Warna merah menjadi lebih kuat","Larutan selalu menjadi tidak berwarna","Terbentuk gas","Larutan membeku"],a:0,e:"Kenaikan jumlah relatif kompleks merah umumnya membuat warna merah tampak lebih pekat."},
{q:"Pernyataan yang termasuk representasi makroskopik adalah ...",o:["Fe³⁺ bereaksi dengan SCN⁻","Jumlah partikel kompleks meningkat","Larutan tampak semakin merah","Kc = [FeSCN²⁺]/([Fe³⁺][SCN⁻])"],a:2,e:"Makroskopik adalah fenomena yang dapat diamati langsung, misalnya warna larutan."},
{q:"Gambaran ion Fe³⁺, SCN⁻, dan FeSCN²⁺ sebagai partikel termasuk level ...",o:["Makroskopik","Submikroskopik","Simbolik","Prosedural"],a:1,e:"Submikroskopik menjelaskan fenomena melalui partikel, ion, dan interaksinya."},
{q:"Manakah yang merupakan representasi simbolik?",o:["Larutan berwarna merah","Partikel bergerak dan bertumbukan","Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq)","Warna larutan terlihat lebih pekat"],a:2,e:"Persamaan reaksi dan rumus Kc merupakan representasi simbolik."},
{q:"Bentuk Kc untuk reaksi Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺ adalah ...",o:["[Fe³⁺][SCN⁻]/[FeSCN²⁺]","[FeSCN²⁺]/([Fe³⁺][SCN⁻])","[Fe³⁺]/([SCN⁻][FeSCN²⁺])","[SCN⁻]/[Fe³⁺]"],a:1,e:"Kc adalah konsentrasi produk dibagi hasil kali konsentrasi reaktan, masing-masing dipangkatkan koefisiennya."},
{q:"Ketika konsentrasi reaktan ditambah dan sistem mencapai kesetimbangan baru pada suhu tetap, nilai Kc ...",o:["Selalu meningkat","Selalu menurun","Tetap","Menjadi nol"],a:2,e:"Nilai Kc untuk reaksi tertentu berubah jika suhu berubah, bukan semata-mata karena konsentrasi diubah."},
{q:"Penjelasan terbaik yang menghubungkan tiga level representasi adalah ...",o:["Warna merah berdiri sendiri dan tidak berkaitan dengan partikel","Persamaan reaksi hanya simbol yang tidak menggambarkan fenomena","Perubahan warna berkaitan dengan perubahan jumlah relatif kompleks, yang dijelaskan melalui persamaan reaksi","Ketiga level harus dipelajari secara terpisah"],a:2,e:"Ketiga level saling melengkapi: fenomena warna, model partikel, dan persamaan kimia menjelaskan sistem yang sama."}
];
function renderQuestion(){
 const q=questions[currentQuestion],selected=answers[currentQuestion];
 $("#questionCounter").textContent=`PERTANYAAN ${currentQuestion+1} DARI ${questions.length}`;
 $("#quizProgressText").textContent=`${Math.round((currentQuestion+1)/questions.length*100)}% selesai`;
 $("#quizProgressBar").style.width=((currentQuestion+1)/questions.length*100)+"%";
 $("#questionArea").innerHTML=`<div class="question-number">SOAL ${String(currentQuestion+1).padStart(2,"0")}</div><h2 class="question-title">${q.q}</h2><div>${q.o.map((o,i)=>`<div class="answer-option ${selected===i?"selected":""}" data-answer="${i}"><span class="option-letter">${"ABCD"[i]}</span><span>${o}</span></div>`).join("")}</div>`;
 $$(".answer-option").forEach(el=>el.addEventListener("click",()=>{answers[currentQuestion]=Number(el.dataset.answer);renderQuestion();}));
 $("#prevQuestion").disabled=currentQuestion===0;
 $("#nextQuestion").textContent=currentQuestion===questions.length-1?"Kumpulkan jawaban ✓":"Berikutnya →";
}
$("#prevQuestion").addEventListener("click",()=>{if(currentQuestion>0){currentQuestion--;renderQuestion();}});
$("#nextQuestion").addEventListener("click",()=>{
 if(currentQuestion<questions.length-1){currentQuestion++;renderQuestion();return;}
 if(Object.keys(answers).length<questions.length){toast("Masih ada soal yang belum dijawab.");return;}
 showResults();
});
function showResults(){
 submitted=true;
 const score=questions.reduce((n,q,i)=>n+(answers[i]===q.a?1:0),0),pct=score*10;
 const panel=$("#resultPanel");panel.classList.remove("hidden");
 panel.innerHTML=`<div class="score-circle" style="background:conic-gradient(#4d83ed ${pct*3.6}deg,#e9eef7 0deg)"><b>${pct}</b></div><h2>${pct>=80?"Hebat! Pemahamanmu sangat baik.":pct>=60?"Bagus, terus tingkatkan!":"Ayo pelajari kembali konsepnya!"}</h2><p>Kamu menjawab benar <b>${score} dari ${questions.length}</b> soal.</p><div class="review-list">${questions.map((q,i)=>`<div class="review-item"><strong class="${answers[i]===q.a?"correct":"incorrect"}">${i+1}. ${answers[i]===q.a?"✓ Benar":"✕ Belum tepat"}</strong>${q.e}</div>`).join("")}</div><button class="btn btn-primary" id="retryQuiz">Ulangi evaluasi ↻</button>`;
 panel.scrollIntoView({behavior:"smooth",block:"start"});
 $("#retryQuiz").addEventListener("click",()=>{answers={};currentQuestion=0;submitted=false;panel.classList.add("hidden");renderQuestion();window.scrollTo({top:0,behavior:"smooth"});});
}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600);}
function navigate(view){
 $$(".view").forEach(v=>v.classList.remove("active"));$("#"+view+"View").classList.add("active");
 $$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 $("#desktopNav")?.classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});
 if(view==="lkpd")renderStep();if(view==="evaluation")renderQuestion();
}
$$("[data-view]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.view)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));
$("#startLkpd").addEventListener("click",()=>navigate("lkpd"));
$("#mobileMenu").addEventListener("click",()=>$(".desktop-nav").classList.toggle("open"));
$("#roleSelect").addEventListener("change",e=>{if(e.target.value==="teacher"){navigate("guide");toast("Mode guru: panduan pembelajaran ditampilkan.");}else{navigate("home");toast("Mode siswa: selamat belajar!");}});
renderStep();renderQuestion();updateProgress();


// Interaksi tiga level representasi: visual warna, model partikel, dan persamaan bergerak bersama.
const repExplanations={
 eq:{macroTitle:"Warna merah stabil",macroText:"Larutan kompleks besi(III)-tiosianat tampak merah dengan intensitas relatif tetap.",subTitle:"Komposisi relatif setimbang",subText:"Fe³⁺, SCN⁻, dan FeSCN²⁺ terus bergerak dan bereaksi dua arah; laju maju sama dengan laju balik.",symbolTitle:"Tidak ada pergeseran netto",symbolText:"Pada keadaan setimbang, Qc = Kc.",direction:"Laju maju = laju balik",tone:"",color:"sedang",counts:[2,2,2],observation:"Intensitas merah relatif tetap."},
 fe:{macroTitle:"Merah cenderung lebih pekat",macroText:"Penambahan Fe³⁺ mendorong pembentukan lebih banyak kompleks merah FeSCN²⁺.",subTitle:"Kompleks bertambah",subText:"Sebagian Fe³⁺ tambahan bereaksi dengan SCN⁻ membentuk FeSCN²⁺; reaksi netto berlangsung ke kanan.",symbolTitle:"Bergeser ke kanan",symbolText:"Sesaat setelah Fe³⁺ ditambahkan, Qc < Kc. Reaksi netto ke kanan hingga tercapai kesetimbangan baru.",direction:"Reaksi netto → kanan",tone:"red",color:"lebih pekat",counts:[3,1,3],observation:"Warna merah cenderung lebih pekat."},
 scn:{macroTitle:"Merah cenderung lebih pekat",macroText:"Penambahan SCN⁻ mendorong pembentukan kompleks FeSCN²⁺.",subTitle:"Kompleks bertambah",subText:"Sebagian SCN⁻ tambahan bereaksi dengan Fe³⁺ membentuk FeSCN²⁺; reaksi netto berlangsung ke kanan.",symbolTitle:"Bergeser ke kanan",symbolText:"Sesaat setelah SCN⁻ ditambahkan, Qc < Kc. Reaksi netto ke kanan hingga tercapai kesetimbangan baru.",direction:"Reaksi netto → kanan",tone:"red",color:"lebih pekat",counts:[1,3,3],observation:"Warna merah cenderung lebih pekat."},
 remove:{macroTitle:"Merah cenderung memudar",macroText:"Pengurangan salah satu reaktan membuat sebagian kompleks merah terurai saat sistem merespons.",subTitle:"Kompleks berkurang",subText:"Reaksi netto berlangsung ke kiri sehingga FeSCN²⁺ terurai dan membentuk kembali ion Fe³⁺ dan SCN⁻.",symbolTitle:"Bergeser ke kiri",symbolText:"Sesaat setelah reaktan dikurangi, Qc > Kc. Reaksi netto ke kiri hingga tercapai kesetimbangan baru.",direction:"Reaksi netto → kiri",tone:"pale",color:"lebih pucat",counts:[3,3,1],observation:"Warna merah cenderung memudar."}
};
function makeParticles(stage,counts){
 if(!stage)return;
 const [fe,scn,complex]=counts;
 const items=[...Array(fe)].map(()=>'<span class="particle p-fe" title="Fe³⁺"></span>')
  .concat([...Array(scn)].map(()=>'<span class="particle p-scn" title="SCN⁻"></span>'))
  .concat([...Array(complex)].map(()=>'<span class="particle p-complex" title="FeSCN²⁺"></span>'));
 stage.innerHTML=items.join('');
 [...stage.children].forEach((el,i)=>{el.style.left=(7+(i*17)%82)+'%';el.style.top=(12+(i*29)%68)+'%';el.style.animationDelay=(i*.13)+'s';});
}
function updateRepView(key){
 const d=repExplanations[key];if(!d)return;
 ['macroTitle','macroText','subTitle','subText','symbolTitle','symbolText'].forEach(k=>document.getElementById(k).textContent=d[k]);
 document.getElementById('directionIndicator').textContent=d.direction;
 const tube=document.getElementById('solutionVisual');tube.className='solution-visual '+d.tone;
 document.getElementById('liquidLabel').textContent=d.color;
 document.getElementById('colorScale').textContent='Intensitas warna: '+d.color;
 document.getElementById('macroObservation').textContent=d.observation;
 document.getElementById('countFe').textContent=d.counts[0];document.getElementById('countScn').textContent=d.counts[1];document.getElementById('countComplex').textContent=d.counts[2];
 makeParticles(document.getElementById('particleStage'),d.counts);
 document.getElementById('symbolArrow').textContent=key==='eq'?'⇌':key==='remove'?'←':'→';
 document.getElementById('symbolFlowArrow').textContent=key==='eq'?'⇌':key==='remove'?'←':'→';
 document.getElementById('repConnection').innerHTML='<b>Hubungan ketiganya:</b> '+d.observation+' Hal ini berkaitan dengan '+(key==='remove'?'berkurangnya':'bertambahnya')+' jumlah relatif kompleks FeSCN²⁺ pada tingkat partikel, sesuai arah reaksi netto yang ditunjukkan persamaan kimia.';
}
const repSelect=document.querySelector('#repState');
if(repSelect){makeParticles(document.getElementById('particleStage'),repExplanations.eq.counts);repSelect.addEventListener('change',()=>updateRepView(repSelect.value));}
function runExplainVisualization(key){
 const required=["exMacro","exSub","exSymbol","linkThree"];
 if(!required.every(k=>String(saved[k]||"").trim())){toast("Lengkapi empat jawaban Explain terlebih dahulu.");return;}
 const d=repExplanations[key];if(!d)return;
 const progress=$("#explainProgress"),grid=$("#explainVisualGrid"),conclusion=$("#explainConclusion");
 progress.classList.add('is-running');grid.classList.remove('played');
 const macroTube=$("#exResultTube"),macroTitle=$("#exMacroResult"),macroDetail=$("#exMacroDetail"),particles=$("#exResultParticles"),subTitle=$("#exSubResult"),subDetail=$("#exSubDetail"),equation=$("#exResultEquation"),symbolTitle=$("#exSymbolResult"),symbolDetail=$("#exSymbolDetail");
 macroTube.className='result-tube';macroTitle.textContent='Mengamati larutan...';macroDetail.textContent='Bandingkan warna larutan sebelum dan sesudah perlakuan.';
 subTitle.textContent='Partikel sedang merespons...';subDetail.textContent='Ion dan kompleks bergerak serta bereaksi dua arah.';
 symbolTitle.textContent='Menganalisis persamaan...';symbolDetail.textContent='Sistem menyesuaikan diri terhadap perubahan konsentrasi.';
 [0,1,2].forEach(i=>progress.children[i*2].classList.toggle('active',i===0));
 setTimeout(()=>{macroTube.classList.add(d.tone);macroTitle.textContent=d.macroTitle;macroDetail.textContent=d.observation;progress.children[0].classList.add('done');progress.children[2].classList.add('active');},350);
 setTimeout(()=>{particles.innerHTML='';const [f,s,c]=d.counts;const html=[...Array(f)].map(()=>'<span class="rp fe"></span>').concat([...Array(s)].map(()=>'<span class="rp scn"></span>')).concat([...Array(c)].map(()=>'<span class="rp complex"></span>'));particles.innerHTML=html.join('');[...particles.children].forEach((el,i)=>{el.style.left=(5+(i*17)%85)+'%';el.style.top=(10+(i*27)%70)+'%';el.style.animationDelay=(i*.12)+'s';});subTitle.textContent=d.subTitle;subDetail.textContent=d.subText;progress.children[2].classList.add('done');progress.children[4].classList.add('active');},1450);
 setTimeout(()=>{equation.innerHTML='Fe³⁺ + SCN⁻ <b>'+ (key==='eq'?'⇌':key==='remove'?'←':'→') +'</b> FeSCN²⁺';symbolTitle.textContent=d.symbolTitle;symbolDetail.textContent=d.symbolText;progress.children[4].classList.add('done');grid.classList.add('played');progress.classList.remove('is-running');conclusion.innerHTML='<b>Kesimpulan hubungan:</b> '+d.observation+' Pada tingkat submikroskopik, '+d.subText+' Secara simbolik, '+d.symbolText+' <br><small>Bandingkan animasi ini dengan jawaban dan data pengamatanmu sendiri.</small>';},2600);
}
const factorContent={
 fe:['Penambahan Fe³⁺','Fe³⁺ merupakan reaktan. Penambahannya menyebabkan sistem bergeser ke kanan untuk mengonsumsi sebagian Fe³⁺ yang ditambahkan, sehingga pembentukan FeSCN²⁺ meningkat.','Fe³⁺ + SCN⁻ → FeSCN²⁺'],
 scn:['Penambahan SCN⁻','SCN⁻ merupakan reaktan. Penambahannya menyebabkan sistem bergeser ke kanan dan membentuk lebih banyak kompleks FeSCN²⁺.','Fe³⁺ + SCN⁻ → FeSCN²⁺'],
 less:['Pengurangan salah satu reaktan','Jika Fe³⁺ atau SCN⁻ dikurangi, sistem bergeser ke kiri untuk mengganti sebagian reaktan yang diambil. Kompleks FeSCN²⁺ cenderung terurai.','FeSCN²⁺ → Fe³⁺ + SCN⁻'],
 heat:['Perubahan suhu','Arah pergeseran bergantung pada apakah reaksi maju bersifat endoterm atau eksoterm. Perlakukan kalor seperti komponen reaksi: menaikkan suhu menggeser ke arah yang menyerap kalor. Untuk sistem Fe³⁺–SCN⁻, pastikan sifat termokimia dari sumber eksperimen sebelum menetapkan arah secara spesifik.','Arah bergantung pada ΔH reaksi'],
 pressure:['Perubahan tekanan pada sistem gas','Tekanan terutama memengaruhi kesetimbangan gas. Peningkatan tekanan (penurunan volume) menggeser kesetimbangan ke sisi dengan jumlah mol gas lebih sedikit. Sistem Fe³⁺–SCN⁻ merupakan kesetimbangan ion dalam larutan, sehingga faktor ini bukan perlakuan utama pada simulasi tersebut.','Bandingkan jumlah mol gas di kedua sisi'],
 catalyst:['Penambahan katalis','Katalis mempercepat reaksi maju dan balik. Katalis tidak mengubah nilai K, tidak mengubah komposisi kesetimbangan, dan tidak menggeser posisi kesetimbangan; sistem hanya mencapai keadaan setimbang lebih cepat.','Posisi kesetimbangan tetap']
};
const factorSelect=document.querySelector('#factorSelect');
if(factorSelect)factorSelect.addEventListener('change',()=>{const d=factorContent[factorSelect.value],box=document.querySelector('#factorAnswer');box.innerHTML=`<h3>${d[0]}</h3><p>${d[1]}</p><div class="factor-equation">${d[2]}</div>`;});
const startLearn=document.querySelector('#startLearn');if(startLearn)startLearn.addEventListener('click',()=>navigate('learn'));
