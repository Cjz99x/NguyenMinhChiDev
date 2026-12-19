const SERVICES=[
{id:"vps",icon:"☁",name:"Cloud VPS",desc:"Máy chủ ảo linh hoạt cho website và ứng dụng.",price:"Liên hệ báo giá"},
{id:"hosting",icon:"▣",name:"Web Hosting",desc:"Không gian lưu trữ website, dễ quản lý và triển khai.",price:"Liên hệ báo giá"},
{id:"domain",icon:"◎",name:"Tên miền",desc:"Tư vấn lựa chọn và quản lý tên miền cho dự án.",price:"Liên hệ báo giá"},
{id:"source",icon:"⌘",name:"Source Code",desc:"Tài nguyên mã nguồn phục vụ học tập và phát triển.",price:"Theo từng sản phẩm"},
{id:"api",icon:"⚡",name:"Developer API",desc:"Tích hợp API và tự động hóa quy trình ứng dụng.",price:"Theo nhu cầu"},
{id:"tools",icon:"⚙",name:"Developer Tools",desc:"Bộ công cụ tiện ích hỗ trợ công việc lập trình.",price:"Xem chi tiết"}
];
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem("nmcd_"+k))??d}catch{return d}};
const write=(k,v)=>localStorage.setItem("nmcd_"+k,JSON.stringify(v));
let user=read("user",null),orders=read("orders",[]),tickets=read("tickets",[]);
function money(n){return new Intl.NumberFormat("vi-VN").format(n)+"đ"}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
function setPage(name){$$(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+name));$$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===name));const titles={home:"Tổng quan",services:"Dịch vụ",orders:"Đơn hàng",wallet:"Ví tài khoản",support:"Hỗ trợ",docs:"Tài liệu API",profile:"Hồ sơ cá nhân",admin:"Quản trị"};$("#pageTitle").textContent=titles[name]||"Tổng quan";$("#crumb").textContent="NGUYENMINHCHIDEV / "+name.toUpperCase();$("#sidebar").classList.remove("open");if(name==="orders")renderOrders();if(name==="support")renderTickets();if(name==="admin")renderAdmin();if(name==="profile")renderProfile()}
function renderService(s){return `<article class="service-card"><div class="service-icon">${s.icon}</div><h3>${s.name}</h3><p>${s.desc}</p><div class="service-foot"><b>${s.price}</b><button data-service="${s.id}">Chi tiết →</button></div></article>`}
function renderServices(){$("#featuredServices").innerHTML=SERVICES.slice(0,3).map(renderService).join("");$("#allServices").innerHTML=SERVICES.map(renderService).join("");$("#statServices").textContent=SERVICES.length}
function openService(id){const s=SERVICES.find(x=>x.id===id);if(!s)return;$("#modalServiceName").textContent=s.name;$("#modalServiceDesc").textContent=s.desc;$("#modalServicePrice").textContent=s.price;$("#orderForm [name=serviceId]").value=id;$("#serviceModal").classList.add("show")}
function renderStats(){$("#statOrders").textContent=orders.length;$("#statTickets").textContent=tickets.length;$("#statBalance").textContent="0đ";$("#walletBalance").textContent="0đ"}
function renderOrders(){const body=$("#ordersTable");body.innerHTML=orders.length?orders.map(o=>`<tr><td>#${o.id}</td><td>${esc(o.service)}</td><td>${new Date(o.date).toLocaleString("vi-VN")}</td><td><span class="tag">Đã tiếp nhận · Demo</span></td></tr>`).join(""):`<tr><td colspan="4" class="empty">Bạn chưa có đơn hàng nào.</td></tr>`}
function renderTickets(){$("#ticketList").innerHTML=tickets.length?tickets.map(t=>`<div class="ticket"><b>${esc(t.title)}</b><small>${esc(t.message)} · ${new Date(t.date).toLocaleString("vi-VN")}</small></div>`).join(""):'<div class="empty">Chưa có yêu cầu hỗ trợ.</div>'}
function renderProfile(){if(user){$("#profileName").value=user.name;$("#profileEmail").value=user.email;$("#profileAvatar").textContent=(user.name||"U")[0].toUpperCase()}}
function renderAdmin(){$("#adminOrders").textContent=orders.length;$("#adminTickets").textContent=tickets.length;$("#adminServiceList").innerHTML=SERVICES.map(s=>`<div class="admin-row"><span>${s.icon} ${s.name}</span><span>${s.price}</span></div>`).join("")}
function renderUser(){const name=user?.name||"Khách";$("#userLabel").textContent=name;$("#avatar").textContent=name[0].toUpperCase();$("#profileAvatar").textContent=name[0].toUpperCase();$(".admin-only").hidden=!(user&&user.role==="admin");renderStats()}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$$("[data-page]").forEach(b=>b.addEventListener("click",()=>setPage(b.dataset.page)));
$$("[data-goto]").forEach(b=>b.addEventListener("click",()=>setPage(b.dataset.goto)));
document.addEventListener("click",e=>{const b=e.target.closest("[data-service]");if(b)openService(b.dataset.service)});
$("#mobileMenu").onclick=()=>$("#sidebar").classList.toggle("open");
$("#accountButton").onclick=()=>user?setPage("profile"):$("#authModal").classList.add("show");
$$("[data-close]").forEach(b=>b.onclick=()=>$("#"+b.dataset.close).classList.remove("show"));
$$(".modal-backdrop").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)m.classList.remove("show")}));
$("#authForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);user={name:f.get("name").trim(),email:f.get("email").trim(),role:"user"};write("user",user);$("#authModal").classList.remove("show");renderUser();toast("Đã tạo phiên demo trên thiết bị này.")};
$("#logoutButton").onclick=()=>{user=null;write("user",null);renderUser();setPage("home");toast("Đã đăng xuất khỏi bản demo.")};
$("#profileForm").onsubmit=e=>{e.preventDefault();if(!user)return toast("Hãy đăng nhập trước.");user.name=$("#profileName").value.trim()||user.name;write("user",user);renderUser();toast("Đã cập nhật hồ sơ demo.")};
$("#orderForm").onsubmit=e=>{e.preventDefault();if(!user){$("#serviceModal").classList.remove("show");$("#authModal").classList.add("show");return toast("Đăng nhập để tạo yêu cầu.")}const f=new FormData(e.target),s=SERVICES.find(x=>x.id===f.get("serviceId"));orders.unshift({id:Date.now().toString().slice(-8),service:s.name,note:f.get("note"),date:new Date().toISOString()});write("orders",orders);$("#serviceModal").classList.remove("show");e.target.reset();renderStats();toast("Đã tạo yêu cầu demo. Chưa phát sinh thanh toán.")};
$("#ticketForm").onsubmit=e=>{e.preventDefault();if(!user){$("#authModal").classList.add("show");return toast("Đăng nhập để gửi yêu cầu.")}const f=new FormData(e.target);tickets.unshift({title:f.get("title"),message:f.get("message"),date:new Date().toISOString()});write("tickets",tickets);e.target.reset();renderTickets();renderStats();toast("Đã gửi yêu cầu hỗ trợ demo.")};
renderServices();renderUser();renderOrders();renderTickets();
