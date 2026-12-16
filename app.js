const checklistData = [
 {group:"1. Ngoại hình & vật lý",items:[
  ["Khung viền, mặt lưng và cụm camera","Soi cấn móp, trầy xước, khe hở màn hình/khung; kiểm tra kính camera nứt, bụi hoặc dấu hiệu tháo mở.","Dùng ánh sáng xiên soi quanh viền và mặt lưng. Khe hở bất thường, màn hình đội lên hoặc pin phồng là dấu hiệu cần dừng kiểm tra và không ép máy xuống."],
  ["Ốc đít cạnh cổng sạc","Kiểm tra đầu ốc có toét cạnh, trầy sơn hoặc khác thường không.","Dùng đèn chiếu trực tiếp vào hai ốc cạnh cổng sạc. Ốc trầy có thể gợi ý từng mở máy nhưng không đủ để kết luận máy đã sửa."],
  ["Khay SIM và dấu hiệu vào nước","Kiểm tra khay, gioăng; quan sát chỉ thị tiếp xúc chất lỏng (LCI) nếu nhìn thấy an toàn.","Tháo khay SIM bằng que đúng cách. Không chọc vật nhọn sâu vào máy. LCI thường chuyển đỏ/hồng khi tiếp xúc chất lỏng; màu và vị trí tùy đời máy. Không phải máy nào cũng đọc được qua khe SIM. Đối chiếu IMEI trên khay chỉ ở đời có in IMEI."]
 ]},
 {group:"2. Hệ thống, linh kiện & khóa máy",items:[
  ["IMEI và Serial Number","Đối chiếu trong Cài đặt → Cài đặt chung → Giới thiệu; kiểm tra hộp/khay nếu có.","Mở Giới thiệu, ghi IMEI/Serial và đối chiếu các nguồn. Tra cứu bảo hành tại https://checkcoverage.apple.com/. Kết quả bảo hành không xác nhận máy chưa sửa, không khóa iCloud hay không phải hàng dựng."],
  ["Lịch sử linh kiện & dịch vụ","Tìm mục Parts and Service History / Lịch sử linh kiện và dịch vụ (tùy đời máy, phiên bản iOS).","Trong Cài đặt → Cài đặt chung → Giới thiệu, đọc trạng thái từng linh kiện nếu mục này xuất hiện. Thông tin và linh kiện được hỗ trợ thay đổi theo model/iOS. “Không xác định” cần yêu cầu giải trình; “Chính hãng” không đồng nghĩa máy chưa từng sửa."],
  ["iCloud / Activation Lock","Xác nhận người bán đã đăng xuất Apple Account và tắt Tìm iPhone; không nhận máy còn khóa kích hoạt.","Yêu cầu người bán tự đăng xuất tài khoản trước mặt bạn. Sau khi sao lưu dữ liệu của họ, chỉ người bán thực hiện xóa máy. Tại màn hình thiết lập sau xóa, kết nối mạng và đi tiếp để xác nhận không yêu cầu Apple Account của chủ cũ."],
  ["MDM / Quản lý từ xa","Kiểm tra có hồ sơ quản lý hoặc màn hình Remote Management trong quá trình kích hoạt không.","Vào Cài đặt → Cài đặt chung → VPN & Quản lý thiết bị (nếu có). Quan trọng hơn, sau khi người bán xóa máy, kết nối Wi‑Fi và kiểm tra có màn hình Remote Management hay không. Nếu có, không mua nếu chưa được tổ chức quản lý gỡ hợp lệ."],
  ["Mã máy và thị trường phân phối","Đọc ký tự đầu và hậu tố vùng của Part Number.","Nhập mã ở phần Tra cứu mã máy phía trên. Mã chỉ là manh mối nguồn phân phối; không dùng riêng mã để kết luận hàng mới, demo hay chất lượng."]
 ]},
 {group:"3. Màn hình & cảm ứng",items:[
  ["Điểm chết, ám màu, sọc và lưu ảnh","Hiển thị nền trắng, đen, đỏ, xanh lá, xanh dương; tăng/giảm độ sáng.","Mở ảnh đơn sắc toàn màn hình hoặc trang kiểm tra màu. Quan sát điểm sáng/tối, sọc, ám màu và bóng lưu ảnh. Với OLED, kiểm tra nền xám ở độ sáng thấp và cao."],
  ["True Tone và Night Shift","Kiểm tra trong Trung tâm điều khiển hoặc Cài đặt → Màn hình & Độ sáng.","Nhấn giữ thanh độ sáng trong Trung tâm điều khiển để tìm True Tone; Night Shift ở Cài đặt → Màn hình & Độ sáng. Không có True Tone có thể do thay màn hoặc cấu hình, nhưng không phải bằng chứng kết luận duy nhất."],
  ["Cảm ứng đa điểm toàn màn hình","Kiểm tra các mép, góc và thao tác kéo liên tục.","Nhấn giữ biểu tượng ứng dụng ở màn hình chính rồi kéo chậm theo đường ziczac qua toàn bộ màn hình. Thử gõ bàn phím ở mọi vùng. Không xóa ứng dụng; chỉ di chuyển biểu tượng rồi thả."]
 ]},
 {group:"4. Sinh trắc học & cảm biến",items:[
  ["Face ID / Touch ID","Thử thiết lập sinh trắc học mới khi người bán đồng ý.","Xóa dữ liệu sinh trắc học cũ chỉ khi chủ máy cho phép. Thử đăng ký khuôn mặt/vân tay và mở khóa nhiều lần. Nếu báo không khả dụng hoặc không thể thiết lập, cần xác minh sửa chữa."],
  ["Cảm biến tiệm cận","Thử trong cuộc gọi điện thoại.","Gọi thử, áp điện thoại lên tai hoặc che vùng cảm biến phía trên màn hình. Màn hình thường tắt khi áp sát và sáng lại khi đưa ra xa."],
  ["Con quay hồi chuyển, xoay màn hình và la bàn","Kiểm tra xoay tự động và ứng dụng La bàn.","Tắt khóa xoay trong Trung tâm điều khiển, xoay máy trong ứng dụng hỗ trợ xoay. Mở La bàn và di chuyển nhẹ; tránh khu vực có vật kim loại/nam châm gây nhiễu."]
 ]},
 {group:"5. Camera & âm thanh",items:[
  ["Camera sau và các mức zoom","Thử từng ống kính/mức zoom có trên model; kiểm tra lấy nét gần/xa.","Chụp vật ở gần và xa, chuyển 0.5x/1x/2x/3x/5x tùy model. Quay video, lia máy, kiểm tra rung, lấy nét, đốm mờ trên nền sáng và kính camera."],
  ["Camera trước và đèn Flash","Chụp selfie, quay video trước; thử đèn flash.","Kiểm tra ảnh có mờ bất thường, bụi, đốm hoặc sai màu. Bật flash trong Camera; một số model điều khiển flash theo chế độ chụp."],
  ["Loa ngoài và loa thoại","Phát âm thanh, gọi thử và nghe ở nhiều mức âm lượng.","Phát nhạc/âm báo tăng âm lượng từ từ. Gọi thử, bật/tắt loa ngoài. Nghe tiếng rè, méo, âm lượng lệch hoặc mất tiếng."],
  ["Micro","Thử Ghi âm và quay video bằng camera trước/sau.","Mở Ghi âm, nói vài câu rồi phát lại. Quay video bằng camera trước và sau, nghe lại tiếng nói; thử gọi điện để kiểm tra micro thoại."]
 ]},
 {group:"6. Pin, sạc & kết nối",items:[
  ["Tình trạng pin và thông báo linh kiện","Xem Cài đặt → Pin → Tình trạng pin & Sạc (tên mục tùy iOS).","Đọc Dung lượng tối đa, thông báo bảo trì và khả năng hiệu năng đỉnh. Trên 85% thường dễ dùng hơn; dưới 80% nên tính chi phí thay pin. Số % không chứng minh pin nguyên bản."],
  ["Cổng sạc và sạc không dây","Cắm cáp phù hợp, thử hai chiều đầu USB-C nếu thiết kế hỗ trợ; thử sạc không dây nếu máy hỗ trợ.","Quan sát có nhận sạc ổn định, chập chờn hoặc nóng bất thường không. Không cố cắm ngược Lightning; kiểm tra chân cổng sạch, không lỏng. Thử sạc không dây/MagSafe nếu model hỗ trợ."],
  ["SIM, sóng di động và khóa mạng","Lắp SIM của nhà mạng khác nếu có thể; gọi và bật dữ liệu di động.","Thử gọi hai chiều, SMS/dữ liệu 4G/5G. Kiểm tra Cài đặt → Cài đặt chung → Giới thiệu → Khóa nhà cung cấp (Carrier Lock), nếu hiển thị “Không giới hạn SIM” là dấu hiệu tốt nhưng vẫn nên thử SIM thực tế."],
  ["Wi‑Fi, Bluetooth, AirDrop và GPS","Kết nối Wi‑Fi, ghép thiết bị Bluetooth, thử AirDrop và định vị.","Kết nối mạng ổn định; ghép tai nghe/loa Bluetooth. AirDrop cần thiết bị Apple khác để thử. Mở Bản đồ/Google Maps ngoài trời để kiểm tra định vị; GPS có thể cần thời gian bắt tín hiệu."]
 ]}
];

const STORAGE_KEY = "icheckpro_state_v1";
let state = loadState();
let deferredInstallPrompt = null;
const $ = s => document.querySelector(s);
function loadState(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||{checks:{}}}catch{return {checks:{}}}}
function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

function renderChecklist(){
 const host=$("#checklist"); host.innerHTML="";
 let index=0;
 checklistData.forEach((group,gi)=>{
  const section=document.createElement("section"); section.className="group";
  const head=document.createElement("div"); head.className="group-head";
  head.innerHTML=`<h3>${escapeHtml(group.group)}</h3><span id="group-count-${gi}"></span>`;
  section.appendChild(head);
  group.items.forEach((item,ii)=>{
   const id=`${gi}-${ii}`; const status=state.checks[id]||"";
   const el=document.createElement("article"); el.className="check-item";
   el.innerHTML=`<div class="item-main"><div class="item-info"><div class="item-title">${++index}. ${escapeHtml(item[0])}</div><div class="item-desc">${escapeHtml(item[1])}</div><button class="detail-link" type="button" data-detail="${id}">Xem cách kiểm tra →</button></div></div>
    <div class="status-row"><button class="status pass ${status==="pass"?"selected":""}" data-status="pass" data-id="${id}" type="button" aria-pressed="${status==="pass"}">✓ Đạt</button><button class="status fail ${status==="fail"?"selected":""}" data-status="fail" data-id="${id}" type="button" aria-pressed="${status==="fail"}">✕ Lỗi</button></div>`;
   section.appendChild(el);
  });
  host.appendChild(section);
 });
 $("#total-pill").textContent=`${index} mục`;
 updateSummary();
}
function updateSummary(){
 let total=0,pass=0,fail=0;
 checklistData.forEach((g,gi)=>{let done=0;g.items.forEach((_,ii)=>{total++;const v=state.checks[`${gi}-${ii}`];if(v==="pass"){pass++;done++}if(v==="fail"){fail++;done++}});const n=$(`#group-count-${gi}`);if(n)n.textContent=`${done}/${g.items.length} đã kiểm tra`});
 const done=pass+fail,pct=Math.round(done/total*100);
 $("#progress-label").textContent=pct+"%";$("#progress-fill").style.width=pct+"%";$("#progress-count").textContent=`${done}/${total} mục đã kiểm tra`;
 $("#passed-count").textContent=pass;$("#failed-count").textContent=fail;$("#pending-count").textContent=total-done;
 if(fail){$("#result-title").textContent="Có mục cần xử lý";$("#result-text").textContent=`Đã ghi nhận ${fail} mục lỗi. Hãy yêu cầu người bán giải thích/khắc phục và kiểm tra lại trước khi quyết định.`}
 else if(done===total){$("#result-title").textContent="Đã hoàn tất checklist";$("#result-text").textContent="Không ghi nhận mục lỗi trong checklist. Điều này không thay thế kiểm định chuyên sâu hoặc xác minh khóa máy."}
 else{$("#result-title").textContent="Đang kiểm tra";$("#result-text").textContent=`Còn ${total-done} mục chưa kiểm tra. Ưu tiên iCloud/Activation Lock, MDM, IMEI và lịch sử linh kiện.`}
}
$("#checklist").addEventListener("click",e=>{
 const statusBtn=e.target.closest("[data-status]");
 if(statusBtn){const id=statusBtn.dataset.id;state.checks[id]=state.checks[id]===statusBtn.dataset.status?"":statusBtn.dataset.status;saveState();renderChecklist();return}
 const detailBtn=e.target.closest("[data-detail]");
 if(detailBtn){const [gi,ii]=detailBtn.dataset.detail.split("-").map(Number);const item=checklistData[gi].items[ii];$("#dialog-title").textContent=item[0];$("#dialog-body").innerHTML=`<p>${escapeHtml(item[1])}</p><ol>${item[2].split(/(?<=[.!?])\\s+/).filter(Boolean).map(x=>`<li>${escapeHtml(x)}</li>`).join("")}</ol>${item[0].includes("Điểm chết")?'<div class="tip"><b>Tìm trên YouTube (ngay trên iPhone đang kiểm tra):</b><p><b>Từ khóa 1:</b> iPhone Screen Test Full Screen Dead Pixel RGB</p><p><b>Từ khóa 2:</b> iPhone Touch Screen Test</p><p><b>Cách kiểm tra:</b> Mở YouTube trên chiếc iPhone cần mua, nhập từ khóa trên và chọn video có các màn hình màu trắng, đen, đỏ, xanh lá, xanh dương. Phóng toàn màn hình, quan sát điểm sáng/tối, sọc, ám màu và bóng lưu ảnh. Sau đó tìm video Touch Screen Test, làm theo hướng dẫn và kéo ngón tay khắp màn hình để phát hiện vùng cảm ứng không nhận.</p><p><b>Lưu ý:</b> Không cần cài ứng dụng test riêng. Video chỉ hỗ trợ kiểm tra sơ bộ; vẫn cần quan sát trực tiếp và thử cảm ứng trên máy.</p></div>':""}${item[0].includes("iCloud")||item[0].includes("MDM")?'<p class="warning"><b>An toàn giao dịch:</b> Không tự ý xóa dữ liệu hoặc đăng xuất tài khoản của người bán. Chủ máy phải thao tác và xác nhận trực tiếp.</p>':""}`;$("#detail-dialog").showModal()}
});
$("#close-dialog").onclick=$("#dialog-done").onclick=()=>$("#detail-dialog").close();
$("#reset-btn").addEventListener("click",()=>{if(confirm("Xóa toàn bộ tiến độ kiểm tra trên thiết bị này và bắt đầu máy mới?")){state={checks:{}};saveState();renderChecklist();window.scrollTo({top:0,behavior:"smooth"})}});
$("#model-code").addEventListener("input",e=>{
 const code=e.target.value.trim().toUpperCase();const first=code[0];const suffix=code.match(/[A-Z]{2}\/A$/)?.[0]||"";
 const types = {
  M: "M: thường là máy bán lẻ (Retail). Không thể kết luận máy mới 100% hoặc chưa kích hoạt chỉ từ chữ M.",
  N: "N: thường được hiểu là máy đổi bảo hành (Replacement). Tình trạng và lịch sử thực tế vẫn cần xác minh.",
  F: "F: thường gắn với máy tân trang/refurbished trong một số mã sản phẩm. Không đủ để kết luận quy trình tân trang hoặc chất lượng.",
  P: "P: thường là mã máy cá nhân hóa/khắc theo yêu cầu.",
  "3": "3: có thể là mã thiết bị dùng cho mục đích đặc biệt/trưng bày ở một số trường hợp; không có quy tắc phổ quát đủ chắc để khẳng định máy demo."
};
 const regions={"VN/A":"Việt Nam","LL/A":"Hoa Kỳ","ZP/A":"Hong Kong / một số thị trường","J/A":"Nhật Bản","KH/A":"Hàn Quốc"};
 let out=code?`${types[first]||"Chưa nhận diện được ký tự đầu. Hãy nhập Part Number đầy đủ trong mục Giới thiệu."}${suffix?`<br><b>Hậu tố ${suffix}:</b> ${regions[suffix]||"Mã thị trường cần tra cứu thêm."}`:""}`:"Nhập mã để xem giải thích.";
 $("#model-result").innerHTML=out;
});
function setupInstall(){
 const card=$("#install-card"),btn=$("#install-btn"),help=$("#ios-help");
 const standalone=()=>window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true;
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
 function refresh(){if(standalone()){card.hidden=true;return}if(ios){card.hidden=false;btn.hidden=true;help.hidden=false;$("#install-title").textContent="Thêm iCheck Pro vào màn hình chính";$("#install-description").textContent="Cài qua menu Chia sẻ của Safari."; }else if(deferredInstallPrompt){card.hidden=false;btn.hidden=false;help.hidden=true}else{card.hidden=true}}
 window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstallPrompt=e;refresh()});
 window.addEventListener("appinstalled",()=>{deferredInstallPrompt=null;card.hidden=true});
 btn.addEventListener("click",async()=>{if(!deferredInstallPrompt)return;deferredInstallPrompt.prompt();await deferredInstallPrompt.userChoice;deferredInstallPrompt=null;refresh()});
 window.matchMedia("(display-mode: standalone)").addEventListener?.("change",refresh);refresh();
}
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(err=>console.warn("SW registration failed",err)))}
renderChecklist();setupInstall();
setTimeout(()=>$("#splash-screen")?.remove(),2600);


// PWA auto-update: kiểm tra bản mới khi mở app và khi quay lại ứng dụng.
(function setupPwaAutoUpdate() {
  if (!("serviceWorker" in navigator) || location.protocol === "file:") return;

  let refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  });

  let swRegistration = null;

  async function checkForUpdate() {
    if (!swRegistration) return;
    try {
      await swRegistration.update();
    } catch (error) {
      console.warn("Không thể kiểm tra bản cập nhật iCheck Pro:", error);
    }
  }

  window.addEventListener("load", async () => {
    try {
      swRegistration = await navigator.serviceWorker.register("./sw.js");
      await checkForUpdate();
    } catch (error) {
      console.warn("SW registration failed", error);
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") checkForUpdate();
  });
})();

