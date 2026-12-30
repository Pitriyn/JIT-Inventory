(function(){const S=document.createElement("link").relList;if(S&&S.supports&&S.supports("modulepreload"))return;for(const P of document.querySelectorAll('link[rel="modulepreload"]'))T(P);new MutationObserver(P=>{for(const I of P)if(I.type==="childList")for(const y of I.addedNodes)y.tagName==="LINK"&&y.rel==="modulepreload"&&T(y)}).observe(document,{childList:!0,subtree:!0});function B(P){const I={};return P.integrity&&(I.integrity=P.integrity),P.referrerPolicy&&(I.referrerPolicy=P.referrerPolicy),P.crossOrigin==="use-credentials"?I.credentials="include":P.crossOrigin==="anonymous"?I.credentials="omit":I.credentials="same-origin",I}function T(P){if(P.ep)return;P.ep=!0;const I=B(P);fetch(P.href,I)}})();const Ie="modulepreload",Pe=function(e){return"/"+e},Le={},Se=function(S,B,T){let P=Promise.resolve();if(B&&B.length>0){document.getElementsByTagName("link");const y=document.querySelector("meta[property=csp-nonce]"),c=(y==null?void 0:y.nonce)||(y==null?void 0:y.getAttribute("nonce"));P=Promise.allSettled(B.map(s=>{if(s=Pe(s),s in Le)return;Le[s]=!0;const o=s.endsWith(".css"),n=o?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${s}"]${n}`))return;const l=document.createElement("link");if(l.rel=o?"stylesheet":Ie,o||(l.as="script"),l.crossOrigin="",l.href=s,c&&l.setAttribute("nonce",c),document.head.appendChild(l),o)return new Promise((a,r)=>{l.addEventListener("load",a),l.addEventListener("error",()=>r(new Error(`Unable to preload CSS for ${s}`)))})}))}function I(y){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=y,window.dispatchEvent(c),!c.defaultPrevented)throw y}return P.then(y=>{for(const c of y||[])c.status==="rejected"&&I(c.reason);return S().catch(I)})},Be=(()=>{const e=`${window.location.origin}/api/auth`;let S=null,B=!1;const T={admin:"all",ppic:["schedule","master-sku","master-bom","master-supplier","manual-spb","summary","materials","distribution","distribution-hourly","warehouse-stock","transit-info","dashboard","master-line-sku"],admin_transit:["stock","transit-inbound","transit-verify-reject","transit-outbound","transit-stock-on-hand","transit-opname","transit-master-receh","tv-inbound","materials","distribution","distribution-hourly","master-block","master-line-sku","master-kamus-opname","print-barcode","dashboard","transit-info","transit-mutation","opname-recap","transit-relocation","transit-anomaly","audit-log","manual-spb"],gudang:["warehouse-stock","warehouse-delivery","warehouse-outbound","materials","distribution","distribution-hourly","transit-info","dashboard","print-barcode","tv-inbound"],operator_line:["prod-inbound","prod-outbound","prod-reject","prod-onhand","prod-bpp","prod-mutation","prod-opname","prod-3in1","pack-3in1","materials","distribution","distribution-hourly","transit-info"],supervisor:["prod-inbound","prod-outbound","prod-reject","prod-onhand","prod-bpp","prod-mutation","prod-opname","prod-3in1","pack-3in1","materials","distribution","distribution-hourly","transit-info","manual-spb","dashboard","transit-mutation","opname-recap","transit-relocation","transit-anomaly","audit-log"]},P={admin:"Administrator",ppic:"PPIC",admin_transit:"Admin Transit",gudang:"Gudang",operator_line:"Operator Line",supervisor:"Supervisor Produksi",viewer:"Viewer"},I={admin:"#/dashboard",ppic:"#/dashboard",admin_transit:"#/stock",gudang:"#/warehouse/stock",operator_line:"#/produksi/inbound",supervisor:"#/produksi/inbound",viewer:"#/dashboard"},y={"/dashboard":"dashboard","/master/sku":"master-sku","/master/bom":"master-bom","/master/block":"master-block","/master/line-sku":"master-line-sku","/master/supplier":"master-supplier","/master/kamus-opname":"master-kamus-opname","/schedule":"schedule","/summary":"summary","/materials":"materials","/distribution":"distribution","/distribution/hourly":"distribution-hourly","/stock":"stock","/warehouse/stock":"warehouse-stock","/warehouse/delivery":"warehouse-delivery","/warehouse/outbound":"warehouse-outbound","/transit/inbound":"transit-inbound","/transit/outbound":"transit-outbound","/transit/stock-on-hand":"transit-stock-on-hand","/transit/info":"transit-info","/transit/mutation":"transit-mutation","/transit/manual-spb":"manual-spb","/tv/inbound":"tv-inbound","/transit/relocation":"transit-relocation","/transit/verify-reject":"transit-verify-reject","/transit/master-receh":"transit-master-receh","/transit/opname":"transit-opname","/transit/anomaly":"transit-anomaly","/audit":"audit-log","/produksi/inbound":"prod-inbound","/produksi/outbound":"prod-outbound","/produksi/reject":"prod-reject","/produksi/onhand":"prod-onhand","/produksi/bpp":"prod-bpp","/produksi/mutation":"prod-mutation","/produksi/opname":"prod-opname","/external/onhand-3p2":"pack-3in1","/external/onhand-3f2":"prod-3in1","/opname-recap":"opname-recap","/print-barcode":"print-barcode"};async function c(d,x){const E=await fetch(`${e}/sign-in/email`,{method:"POST",headers:{"Content-Type":"application/json"},credentials:"include",body:JSON.stringify({email:d,password:x})});if(!E.ok){const v=await E.json().catch(()=>null);throw new Error((v==null?void 0:v.message)||(v==null?void 0:v.error)||"Email atau password salah")}const b=await E.json();return S=b.user||null,B=!0,S&&(localStorage.setItem("pmc_current_user",S.name||"User"),localStorage.setItem("pmc_current_role",S.role||"viewer"),localStorage.setItem("pmc_current_email",S.email||"")),b}async function s(){try{await fetch(`${e}/sign-out`,{method:"POST",credentials:"include"})}catch{}S=null,B=!1,localStorage.removeItem("pmc_current_user"),localStorage.removeItem("pmc_current_role"),localStorage.removeItem("pmc_current_email")}async function o(){if(B&&S)return S;try{const d=await fetch(`${e}/get-session`,{credentials:"include"});if(!d.ok)return S=null,B=!0,localStorage.removeItem("pmc_current_user"),localStorage.removeItem("pmc_current_role"),localStorage.removeItem("pmc_current_email"),null;const x=await d.json();return S=(x==null?void 0:x.user)||null,B=!0,S&&(localStorage.setItem("pmc_current_user",S.name||"User"),localStorage.setItem("pmc_current_role",S.role||"viewer"),localStorage.setItem("pmc_current_email",S.email||"")),S}catch{const d=localStorage.getItem("pmc_current_role");return d?(S={name:localStorage.getItem("pmc_current_user")||"User",role:d,email:localStorage.getItem("pmc_current_email")||""},B=!0,S):(S=null,B=!0,null)}}function n(){if(S)return S;const d=localStorage.getItem("pmc_current_role");return d?{name:localStorage.getItem("pmc_current_user")||"User",role:d,email:localStorage.getItem("pmc_current_email")||""}:null}function l(d){const x=n();if(!x)return!1;const E=x.role||"viewer",b=T[E];return b==="all"?!0:b?b.includes(d):!1}function a(d){const x=n();if(!x)return!1;const E=x.role||"viewer";if(T[E]==="all")return!0;const b=y[d];return b?l(b):!0}function r(){const d=n(),x=(d==null?void 0:d.role)||"viewer";return I[x]||"#/dashboard"}function k(d){return P[d]||d||"Viewer"}function h(){return!!n()}function p(){S=null,B=!1}return{login:c,logout:s,getSession:o,getCurrentUser:n,hasAccess:l,canAccessRoute:a,getDefaultRoute:r,getRoleLabel:k,isLoggedIn:h,clearCache:p,ROLE_PERMISSIONS:T,ROLE_LABELS:P}})();window.Auth=Be;const Ee=(()=>{const e=`${window.location.origin}/api`,S={};function B(a,r){S[a]||(S[a]=[]),S[a].push(r)}function T(a,r){S[a]&&(S[a]=S[a].filter(k=>k!==r))}function P(a,r){S[a]&&S[a].forEach(k=>k(r))}let I=!0;async function y(){try{const{get:a,set:r}=await Se(async()=>{const{get:d,set:x}=await import("./index-DwnyWBFG.js");return{get:d,set:x}},[]);let k=await a("offline_queue_pmc")||[];if(k.length===0)return;console.log(`[PWA] Processing ${k.length} offline requests...`);const h=[];let p=0;for(const d of k)try{const x=await fetch(d.url,d.options);x.ok?p++:(console.error(`[PWA] Background sync failed for URL: ${d.url}`,await x.text()),h.push(d))}catch{console.warn("[PWA] Still offline, keeping request in queue"),h.push(d)}await r("offline_queue_pmc",h),p>0&&(P("data_sync_required",{source:"background_sync"}),P("toast",{type:"success",message:`${p} data mutasi yang tertunda berhasil diselaraskan.`}))}catch(a){console.warn("[PWA] Offline queue processing skipped:",a.message)}}function c(a){I!==a&&(I=a,P("apiStatusChanged",I),s(I),a===!0&&y())}function s(a){let r=document.getElementById("global-api-banner");if(a)r&&(r.style.display="none");else{if(!r&&(r=document.createElement("div"),r.id="global-api-banner",r.style.cssText="position:fixed; top:0; left:0; width:100%; background:#f39c12; color:white; text-align:center; padding:8px; font-weight:bold; z-index:9999; box-shadow:0 2px 10px rgba(0,0,0,0.5); font-size:14px; display:flex; justify-content:center; align-items:center; gap:10px;",r.innerHTML=`
          <div style="width:10px; height:10px; background:white; border-radius:50%; animation: pulse 1.5s infinite"></div>
          ⚠️ OFFLINE MODE - Sinyal Terputus. Pemotongan Barcode akan tersimpan otomatis di perangkat ini dan terkirim saat sinyal kembali.
        `,document.body.appendChild(r),!document.getElementById("pulse-anim"))){const k=document.createElement("style");k.id="pulse-anim",k.innerHTML="@keyframes pulse { 0% { opacity:1; transform:scale(1); } 50% { opacity:0.4; transform:scale(1.2); } 100% { opacity:1; transform:scale(1); } }",document.head.appendChild(k)}r.style.display="flex"}}async function o(a,r={}){try{const k=await fetch(a,{...r,credentials:"include"});return I||c(!0),k}catch(k){c(!1);const h=r.method?r.method.toUpperCase():"GET";if(["POST","PUT","DELETE"].includes(h))try{const{get:p,set:d}=await Se(async()=>{const{get:E,set:b}=await import("./index-DwnyWBFG.js");return{get:E,set:b}},[]);console.warn(`[PWA] Network error, queuing request: ${h} ${a}`);let x=await p("offline_queue_pmc")||[];return x.push({url:a,options:r,timestamp:Date.now()}),await d("offline_queue_pmc",x),{ok:!0,json:async()=>({success:!0,message:"⚠️ Tersimpan Offline (Menunggu Sinyal Wi-Fi)",offlineQueued:!0}),text:async()=>"Offline Queued"}}catch{console.warn("[PWA] IndexedDB unavailable, cannot queue offline")}throw k}}const n={apiConnected:!0,skuList:[],uomConversions:[{uom:"ROL",unit:"1 Roll",conversion:"1000 meter"},{uom:"PCS",unit:"1 Pieces",conversion:"-"},{uom:"KG",unit:"1 Kilogram",conversion:"1000 gram"},{uom:"LBR",unit:"1 Lembar",conversion:"-"}],supplierList:[],bomData:[],palletQtyMap:{},linePerSku:[],schedules:[],warehouseInventory:[],transitInventory:[],blockLayout:[],transitStock:{},usedBarcodes:new Set,stockMutations:[],activeDeliveries:[],lineStock:[],lineBarcodes:[],pendingReturns:[],transitOutboundPending:[],transitInfoCache:{blocks:[]},materialReceh:[],lineMutations:[],lineMutationReportRaw:{reportList:[]},stockChecks:{},externalOnhand:{"3P2":{stock:{},barcodes:[]},"3F2":{stock:{},barcodes:[]}},_schedulesLoaded:!1,_barcodeCounter:0,_midCounter:0},l={API_BASE:e,on:B,off:T,emit:P,safeFetch:o};return Object.keys(n).forEach(a=>{Object.defineProperty(l,a,{get:()=>n[a],set:r=>{n[a]=r}})}),setTimeout(()=>{if(window.io){const a=window.io(window.location.origin,{reconnectionDelay:3e3,reconnectionDelayMax:15e3,reconnectionAttempts:10,timeout:1e4,transports:["websocket","polling"]});a.on("connect",()=>{console.log("[Socket] Connected to real-time server:",a.id)}),a.on("transit_stock_updated",r=>{console.log("[Socket] Transit Stock Updated:",r),P("data_sync_required",r)}),a.on("line_stock_updated",r=>{console.log("[Socket] Line Stock Updated:",r),P("data_sync_required",r)}),a.on("warehouse_stock_updated",r=>{console.log("[Socket] Warehouse Stock Updated:",r),P("data_sync_required",r)}),a.on("disconnect",()=>{console.log("[Socket] Disconnected from server")}),document.addEventListener("visibilitychange",()=>{document.hidden?a.disconnect():a.connect()})}else console.warn("[Socket] socket.io client not found. Real-time updates disabled.")},1500),l})();window.PMCStore=Ee;(e=>{e.API_BASE,e.safeFetch,e.emit;function S(p){const{id:d,...x}=p;e.safeFetch(`${e.API_BASE}/master/supplier`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(x)}).then(E=>{if(!E.ok)throw new Error("Gagal menyimpan Supplier. Pastikan Kode tidak duplikat.");return e.loadMasterDataFromAPI()}).catch(E=>{console.error("Error adding supplier",E),alert(E.message)})}function B(p,d){e.safeFetch(`${e.API_BASE}/master/supplier/${p}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)}).then(x=>{if(!x.ok)throw new Error("Gagal update supplier");return e.loadMasterDataFromAPI()}).catch(x=>{console.error("Error updating supplier",x),alert(x.message)})}function T(p){e.safeFetch(`${e.API_BASE}/master/supplier/${p}`,{method:"DELETE"}).then(d=>{if(!d.ok)throw new Error("Gagal menghapus supplier");return e.loadMasterDataFromAPI()}).catch(d=>{console.error("Error deleting supplier",d),alert(d.message)})}function P(p){const d=new Date;return d.setDate(d.getDate()+p),d.toISOString().split("T")[0]}P(0),P(-1),P(1);const I={};async function y(){return I.master||(I.master=(async()=>{try{const p=[e.safeFetch(`${e.API_BASE}/master/sku`),e.safeFetch(`${e.API_BASE}/master/supplier`),e.safeFetch(`${e.API_BASE}/master/bom`),e.safeFetch(`${e.API_BASE}/master/line-sku`),e.safeFetch(`${e.API_BASE}/master/pallet-qty`)],[d,x,E,b,v]=await Promise.all(p.map(m=>m.catch(()=>null)));if(d&&d.ok){const m=await d.json();e.skuList=m||[],e.emit("skuChanged")}if(x&&x.ok){const m=await x.json();e.supplierList=m||[],e.emit("supplierChanged")}if(E&&E.ok){const m=await E.json(),f={};(m||[]).forEach(i=>{const t=i.skuId||i.sku_id;f[t]||(f[t]={skuId:t,components:[]}),f[t].components.push({id:i.id,name:i.materialName||i.name,oracleCode:i.oracleCode||i.oracle_code||"",coefficient:parseFloat(i.coefficient)||0,uom:i.uom,rounding:i.rounding||"ceiling",line:i.line||null})}),e.bomData=Object.values(f),e.emit("bomChanged")}if(b&&b.ok){const m=await b.json();e.linePerSku=m||[],e.emit("linePerSkuChanged")}if(v&&v.ok){const m=await v.json();if(m&&Array.isArray(m)){const f={};m.forEach(i=>{f[i.materialName]=i.qtyPerPallet}),e.palletQtyMap=f}e.emit("palletQtyChanged")}console.log("✅ Master data loaded from database.")}catch(p){console.warn("⚠️ Error loading master data:",p)}try{await Promise.all([e.loadWarehouseStockFromAPI(),e.loadTransitLayoutFromAPI()])}finally{delete I.master}})()),I.master}async function c(){try{const p=await e.safeFetch(`${e.API_BASE}/master/block-layout`);if(p.ok){const d=await p.json();d&&d.length>0&&(e.blockLayout=d.map(x=>({id:x.id,blockCode:x.blockCode,skuCategories:x.skuCategories||[],rows:(x.rows||[]).map(E=>({id:E.id,rowNumber:E.rowNumber,maxPallets:E.maxPallets,material:E.materialName||"",assignedLines:E.assignedLines||[],lines:E.assignedLines||[],isFlexible:E.isFlexible||!1}))})),e.emit("layoutChanged"))}}catch(p){console.warn("Error loading transit layout:",p)}await Promise.all([e.loadTransitInfoFromAPI(),e.loadActiveDeliveriesFromAPI(),e.loadTransitOutboundPendingFromAPI(),e.loadLineStockFromAPI(),e.loadLineBarcodesFromAPI(),e.loadPendingReturnsFromAPI()])}async function s(){try{const p=await e.safeFetch(`${e.API_BASE}/warehouse/stock`);if(p.ok){const d=await p.json();e.warehouseInventory=d.map(x=>({...x,material:x.materialName,supplier:x.supplierName,barcodeStart:x.barcode,barcodeEnd:x.barcode})),e.emit("warehouseStockChanged"),console.log("✅ Warehouse stock loaded from database.")}await e.loadWarehouseCountersFromAPI()}catch(p){console.warn("⚠️ Error loading warehouse stock:",p)}}async function o(){try{const p=await e.safeFetch(`${e.API_BASE}/warehouse/counters`);if(p.ok){const d=await p.json();e._barcodeCounter=d.barcodeCounter||0,e._midCounter=d.midCounter||0,console.log(`✅ System counters synced: Barcode=${e._barcodeCounter}, MID=${e._midCounter}`)}}catch(p){console.warn("⚠️ Error syncing warehouse counters:",p)}}async function n(){return I.schedules||(I.schedules=(async()=>{try{const p=await e.safeFetch(`${e.API_BASE}/schedule`);if(!p.ok)throw new Error("Failed to fetch PMCStore.schedules");const d=await p.json();d&&d.length>0?e.schedules=d.map(x=>{let E=x.date;if(E&&typeof E!="string"){const b=new Date(E),v=b.getFullYear(),m=String(b.getMonth()+1).padStart(2,"0"),f=String(b.getDate()).padStart(2,"0");E=`${v}-${m}-${f}`}else E&&E.includes("T")&&(E=E.split("T")[0]);return{id:x.id,date:E,line:x.line,skuId:x.skuId||x.sku_id||x.skuCode||x.skuid,sh1:x.sh1||0,sh2:x.sh2||0,sh3:x.sh3||0,status:x.status||"pending"}}):e.schedules=[],e._schedulesLoaded=!0,e.emit("scheduleChanged"),console.log(`✅ Schedules loaded from API: ${e.schedules.length} records`)}catch(p){console.warn("⚠️ Could not load PMCStore.schedules from API",p.message),e._schedulesLoaded=!0,e.emit("scheduleChanged")}finally{delete I.schedules}})()),I.schedules}const l="pmc_dashboard_init_cache",a="pmc_dashboard_init_ts";function r(p){if(p.schedules&&p.schedules.length>0?e.schedules=p.schedules.map(d=>{let x=d.date;if(x&&typeof x!="string"){const E=new Date(x);x=`${E.getFullYear()}-${String(E.getMonth()+1).padStart(2,"0")}-${String(E.getDate()).padStart(2,"0")}`}else x&&x.includes("T")&&(x=x.split("T")[0]);return{id:d.id,date:x,line:d.line,skuId:d.skuId||d.sku_id||d.skuCode||d.skuid,sh1:d.sh1||0,sh2:d.sh2||0,sh3:d.sh3||0,status:d.status||"pending"}}):e.schedules=[],e._schedulesLoaded=!0,p.master){e.skuList=p.master.sku||[],e.supplierList=p.master.supplier||[],e.bomData=(p.master.bom||[]).map(x=>({skuId:x.skuId,components:x.components.map(E=>({id:E.id,name:E.materialName||E.name,oracleCode:E.oracleCode||"",coefficient:parseFloat(E.coefficient)||0,uom:E.uom,rounding:E.rounding||"ceiling",line:E.line||null}))})),e.linePerSku=p.master.lineSku||[];const d={};(p.master.palletQty||[]).forEach(x=>{d[x.materialName]=x.qty}),e.palletQtyMap=d}return e.blockLayout=(p.transitLayout||[]).map(d=>{let x=d.skuCategories||[];if(typeof x=="string")try{x=JSON.parse(x)}catch{x=[]}return Array.isArray(x)||(x=[]),{id:d.id,blockCode:d.blockCode,skuCategories:x,rows:(d.blockRows||d.rows||[]).map(E=>{let b=[];if(typeof E.assignedLines=="string")try{b=JSON.parse(E.assignedLines)}catch{b=[E.assignedLines]}else Array.isArray(E.assignedLines)&&(b=E.assignedLines);return{id:E.id,rowNumber:E.rowNumber,maxPallets:E.maxPallets,material:E.materialName||"",assignedLines:b,lines:b,isFlexible:E.isFlexible||!1}})}}),e.warehouseInventory=(p.warehouseStock||[]).map(d=>({...d,material:d.materialName,supplier:d.supplierName,barcodeStart:d.barcode,barcodeEnd:d.barcode})),p.warehouseCounters&&(e._barcodeCounter=p.warehouseCounters.barcodeCounter||0,e._midCounter=p.warehouseCounters.midCounter||0),p.transitInfo&&(e.transitInfoCache=p.transitInfo,e.transitStock={},p.transitInfo.blocks&&p.transitInfo.blocks.forEach(d=>{e.transitStock[d.id]={},d.rows.forEach(x=>{e.transitStock[d.id][x.id]={material:x.material,qty:x.qty,pcs:x.pcs||x.qty*(e.getPalletQty(x.material)||1)}})})),(p.usedBarcodes||[]).forEach(d=>e.usedBarcodes.add(d.barcode)),e.transitInventory=(p.transitInventory||[]).map(d=>({...d,material:d.materialName,rowId:d.blockRowId})),e.activeDeliveries=(p.activeDeliveries||[]).map(d=>({...d,items:(d.items||[]).map(x=>({...x,material:x.materialName}))})),e.lineStock=p.lineStock||[],e.pendingReturns=p.pendingReturns||[],["scheduleChanged","skuChanged","supplierChanged","bomChanged","linePerSkuChanged","palletQtyChanged","layoutChanged","warehouseStockChanged","transitChanged","activeDeliveryChanged","lineStockChanged"].forEach(d=>e.emit(d)),{stats:p.stats,daily:p.dailyProduction,recent:p.recentSchedules}}async function k(){try{const p=performance.now(),d=await e.safeFetch(`${e.API_BASE}/dashboard/init`);if(!d.ok)throw new Error("Failed to load init data");const x=await d.json();console.log(`🌐 API /dashboard/init fetched in ${Math.round(performance.now()-p)}ms`);try{localStorage.setItem(l,JSON.stringify(x)),localStorage.setItem(a,String(Date.now()))}catch{try{localStorage.removeItem(l)}catch{}}return r(x)}catch(p){throw console.error("Error in _fetchAndCacheInitData:",p),p}finally{delete I.init}}async function h(p=!1){if(I.init)return I.init;try{const d=localStorage.getItem(l),x=parseInt(localStorage.getItem(a)||"0"),E=Date.now()-x;if(d&&E<6e5){const b=performance.now(),v=JSON.parse(d),m=r(v);return console.log(`⚡ Dashboard INSTANT from cache in ${Math.round(performance.now()-b)}ms (age: ${Math.round(E/1e3)}s)`),p||setTimeout(()=>{k().then(()=>{console.log("🔄 Background refresh complete"),(window.location.hash.startsWith("#/dashboard")||window.location.hash===""||window.location.hash==="#/")&&e.emit("data_sync_required",{source:"background_refresh"})}).catch(f=>console.warn("Background refresh failed:",f.message))},500),m}}catch(d){console.warn("Cache read failed, falling back to API:",d.message)}return I.init=k(),I.init}e.addSupplier=S,e.updateSupplier=B,e.deleteSupplier=T,e.loadMasterDataFromAPI=y,e.loadTransitLayoutFromAPI=c,e.loadWarehouseStockFromAPI=s,e.loadWarehouseCountersFromAPI=o,e.loadSchedulesFromAPI=n,e.loadDashboardInitFromAPI=h})(window.PMCStore);(e=>{const S=e.API_BASE;e.safeFetch,e.emit;function B(u){const $=e._barcodeCounter+1,D=[];for(let F=0;F<u;F++)e._barcodeCounter++,D.push(String(e._barcodeCounter).padStart(5,"0"));const N=e._barcodeCounter;return{start:String($).padStart(5,"0"),end:String(N).padStart(5,"0"),barcodes:D}}function T(){e._midCounter++;const u=new Date;return"MID-"+(u.getFullYear().toString()+String(u.getMonth()+1).padStart(2,"0")+String(u.getDate()).padStart(2,"0"))+"-"+String(e._midCounter).padStart(3,"0")}function P(){return[...e.warehouseInventory].sort((u,$)=>new Date(u.dateIn)-new Date($.dateIn))}function I(u){const $={material:u.material,supplier:u.supplier,qtyPerPallet:u.qtyPerPallet,palletsTotal:u.palletsAvailable,dateIn:u.dateIn};e.safeFetch(`${e.API_BASE}/warehouse/stock`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify($)}).then(D=>{if(!D.ok)throw new Error("Gagal menambah stok gudang");return e.loadWarehouseStockFromAPI()}).catch(D=>{console.error("Error adding warehouse stock",D),alert(D.message)})}function y(u){e.safeFetch(`${e.API_BASE}/warehouse/stock/${u}`,{method:"DELETE"}).then($=>{if(!$.ok)throw new Error("Gagal menghapus stok");return e.loadWarehouseStockFromAPI()}).catch($=>{console.error("Error deleting warehouse stock",$),alert($.message)})}function c(u){return e.skuList.find($=>$.id===u||$.code===u)}function s(u){const $=c(u),D=$?$.id:u;return e.bomData.find(N=>N.skuId===D||N.skuId===u)}function o(){return[...new Set(e.schedules.map(u=>u.date))].sort()}function n(u){for(const $ of e.bomData)for(const D of $.components)if(D.name===u)return D.uom;return"PCS"}function l(u){const $=e.schedules.filter(N=>N.date===u),D={};return $.forEach(N=>{const F=`${N.skuId}-${N.line||"global"}`;D[F]||(D[F]={skuId:N.skuId,line:N.line,sh1:0,sh2:0,sh3:0}),D[F].sh1+=N.sh1,D[F].sh2+=N.sh2,D[F].sh3+=N.sh3}),Object.values(D).map(N=>{var F;return{...N,total:N.sh1+N.sh2+N.sh3,skuName:((F=c(N.skuId))==null?void 0:F.name)||N.skuId}})}function a(u,$){return $==="ceiling"?Math.ceil(u):$==="2decimal"?Math.round(u*100)/100:$==="3decimal"?Math.round(u*1e3)/1e3:$==="4decimal"?Math.round(u*1e4)/1e4:u}function r(u){const $={};return(u||[]).forEach(D=>{(D.rows||[]).forEach(N=>{N.material&&($[N.material]||($[N.material]=0),Array.isArray(N.pallets)?N.pallets.forEach(F=>{if(F!==""&&F!==null&&F!==void 0){const z=parseFloat(F);isNaN(z)||($[N.material]+=z)}}):typeof N.pcs=="number"?$[N.material]+=N.pcs:typeof N.qty=="number"&&($[N.material]+=N.qty))})}),$}function k(u){if(e.stockChecks[u])return r(e.stockChecks[u].blocks);const $=Object.keys(e.stockChecks).sort();let D=null;for(const N of $)if(N<u)D=N;else break;return D&&e.stockChecks[D]?r(e.stockChecks[D].blocks):{}}function h(u,$){if($<=0)return{batches:[],totalAllocatedPcs:0};const D=P().filter(q=>q.material===u&&q.palletsAvailable>0);let N=$;const F=[];let z=0;for(const q of D){if(N<=0)break;const Y=Number(q.qtyPerPallet)||j(u)||1,V=Y*q.palletsAvailable;let ae=0;V<=N?ae=q.palletsAvailable:ae=Math.ceil(N/Y);const ne=ae*Y;F.push({supplier:q.supplier,qtyPerPallet:Y,pallets:ae,pcs:ne}),N-=ne,z+=ne}if(N>0){const q=j(u)||1,Y=Math.ceil(N/q),V=Y*q;F.push({supplier:"Master Data",qtyPerPallet:q,pallets:Y,pcs:V}),z+=V}return{batches:F,totalSPB:z}}let p={date:null,result:null,ts:0};async function d(u){const $=Date.now();if(p.date===u&&p.result&&$-p.ts<5e3)return p.result;const D=l(u),N=[],F={},z=k(u);D.forEach(V=>{const ae=s(V.skuId);if(!ae)return;const ne=[];ae.components.forEach(oe=>{if(oe.line&&!String(oe.line).split(",").map(he=>he.trim()).includes(String(V.line).trim()))return;const se=a(V.sh1*oe.coefficient,oe.rounding),de=a(V.sh2*oe.coefficient,oe.rounding),ie=a(V.sh3*oe.coefficient,oe.rounding),pe=(V.sh1>0?1:0)+(V.sh2>0?1:0)+(V.sh3>0?1:0),ce=pe===0?1:pe,ve=(V.sh1+V.sh2+V.sh3)/ce/7*2,re=a(ve*oe.coefficient,oe.rounding),le=se+de+ie+re;ne.push({...oe,sh1:se,sh2:de,sh3:ie,buffer:re,total:le}),F[oe.name]||(F[oe.name]={name:oe.name,uom:oe.uom,sh1:0,sh2:0,sh3:0,buffer:0,rawTotal:0}),F[oe.name].sh1+=se,F[oe.name].sh2+=de,F[oe.name].sh3+=ie,F[oe.name].buffer+=re,F[oe.name].rawTotal+=le}),N.push({skuId:V.skuId,skuName:V.skuName,sh1:V.sh1,sh2:V.sh2,sh3:V.sh3,materials:ne})});const q=Object.values(F).map(V=>{V.sisaStok=z[V.name]||0,V.total=Math.max(0,V.rawTotal-V.sisaStok);const ae=e._allocateFromWMS(V.name,V.total),ne=ae.batches.length>0?ae.batches[0].qtyPerPallet:j(V.name),oe=ae.batches.reduce((se,de)=>se+de.pallets,0);return{...V,batches:ae.batches,palletQty:ne,palletCount:oe,totalSPB:ae.totalSPB}}),Y={perSku:N,grouped:q};return p={date:u,result:Y,ts:Date.now()},Y}let x={date:null,result:null,ts:0};async function E(u){const $=Date.now();if(x.date===u&&x.result&&$-x.ts<5e3)return x.result;try{const D=await d(u),N=(D==null?void 0:D.grouped)||[],F=[];if(!N||N.length===0)return F;const z={};return N.forEach(q=>{if(q.totalSPB<=0)return;const Y=[q.sh1,q.sh2,q.sh3],V=Y.filter(ie=>ie>0).length||1,ae=q.buffer/V,ne=[];q.batches.forEach(ie=>{const pe=Number(ie.qtyPerPallet)||0;for(let ce=0;ce<ie.pallets;ce++)ne.push({supplier:ie.supplier,qty:pe})});let oe=q.sisaStok;const se=[0,0,0],de={0:[],1:[],2:[]};for(let ie=0;ie<3;ie++){const pe=Y[ie]+(Y[ie]>0?ae:0);if(oe>=pe)se[ie]=0,oe-=pe;else{let ce=pe-oe;for(oe=0;ce>0&&ne.length>0;){const me=ne.shift();de[ie].push(me),se[ie]+=me.qty,ce-=me.qty}ce<0&&(oe+=Math.abs(ce))}}z[q.name]={kirimSH1:se[0],kirimSH2:se[1],kirimSH3:se[2],bufferPerShift:ae,sisaStok:q.sisaStok,shiftPallets:de}}),N.forEach(q=>{if(q.totalSPB<=0)return;const Y=z[q.name];if(!Y)return;const V=Y.bufferPerShift,ae={name:q.name,kirimSH1:Y.kirimSH1,kirimSH2:Y.kirimSH2,kirimSH3:Y.kirimSH3,slots:{SH1:[],SH2:[],SH3:[]}};let ne=Y.sisaStok;["SH1","SH2","SH3"].forEach((oe,se)=>{const de=[q.sh1,q.sh2,q.sh3],ie=Y[`kirim${oe}`],pe=de[se]/4;if(ie<=0){for(let ge=0;ge<4;ge++)ae.slots[oe].push({pallets:0,details:[]}),ne=Math.max(0,ne-pe);return}const ce=Y.shiftPallets[se],me=ce.length,ve=Math.floor(me/4);let re=me%4,le=0;for(let ge=0;ge<4;ge++){let he=ve+(re>0?1:0);re>0&&re--;const xe=[];let ke=0;for(;he>0&&le<me;){const be=ce[le];xe.push({supplier:be.supplier,qty:be.qty}),ke+=be.qty,le++,he--}ae.slots[oe].push({pallets:ke,details:xe})}}),F.push(ae)}),x={date:u,result:F,ts:Date.now()},F}catch(D){return console.error("Fallback hourly distribution error",D),[]}}async function b(u){const $=await E(u);let D=Array.isArray($)?$:[];try{const N=await e.safeFetch(`${e.API_BASE}/manual-spb`);N.ok&&(await N.json()).filter(q=>(q.targetDate?q.targetDate.split("T")[0]:q.createdAt?q.createdAt.split("T")[0]:null)===u).forEach(q=>{const Y=q.targetShift?`SH${q.targetShift}`:"SH1";q.items.forEach(V=>{let ae=D.find(se=>se.name===V.materialName);ae||(ae={name:V.materialName,kirimSH1:0,kirimSH2:0,kirimSH3:0,slots:{SH1:[],SH2:[],SH3:[]},isManualRow:!0},["SH1","SH2","SH3"].forEach(se=>{ae.slots[se]=Array.from({length:4},()=>({pallets:0,details:[]}))}),D.push(ae));const ne=j(V.materialName)||1,oe=V.qtyPallets*ne;if(ae[`kirim${Y}`]+=oe,ae.slots[Y]&&ae.slots[Y][0]){const se=ae.slots[Y][0];se.pallets+=oe,se.details||(se.details=[]),se.details.push({supplier:`Manual (${q.spbNumber})`,qty:ne,isManual:!0})}})})}catch(N){console.warn("Failed to merge manual SPBs into distribution:",N)}return D.forEach(N=>{["SH1","SH2","SH3"].forEach(F=>{let z=0,q=!1;const Y=N.slots[F];if(Y)for(let V=1;V<=Y.length;V++){const ae=`${u}_${F}_${V}`,ne=e.activeDeliveries.find(se=>se.id===ae),oe=Y[V-1];if(ne&&(ne.status==="delivering"||ne.status==="completed"||ne.items.some(se=>se.scanned>0))){const se=ne.items.find(de=>de.material===N.name);if(se){const de=j(N.name)||1,ie=se.scanned*de;(se.scanned>0||ne.status!=="preparing")&&(oe.pallets=ie,oe.pending=!1,oe.details=Array.from({length:se.scanned||0}).map(()=>({supplier:"Aktual Gudang",qty:de})),q=!0)}}oe&&oe.pallets&&(z+=oe.pallets)}q&&(N[`kirim${F}`]=z)}),N.totalSPB=N.kirimSH1+N.kirimSH2+N.kirimSH3}),D}async function v(){try{const z=await e.safeFetch(`${e.API_BASE}/dashboard/stats`);if(z.ok)return await z.json()}catch(z){console.error("Error fetching stats",z)}const u=e.skuList.length,$=e.bomData.reduce((z,q)=>z+q.components.length,0),D=o(),N=e.schedules.reduce((z,q)=>z+q.sh1+q.sh2+q.sh3,0),F=e.schedules.filter(z=>z.status==="pending").length>0?[...new Set(e.schedules.filter(z=>z.status==="pending").map(z=>z.date))].length:0;return{totalSKU:u,totalBOM:$,totalBox:N,pending:F,dates:D}}async function m(){try{const $=await e.safeFetch(`${e.API_BASE}/dashboard/daily-production`);if($.ok)return await $.json()}catch($){console.error("Error fetching daily production",$)}const u={};return e.schedules.forEach($=>{u[$.date]||(u[$.date]={sh1:0,sh2:0,sh3:0}),u[$.date].sh1+=$.sh1,u[$.date].sh2+=$.sh2,u[$.date].sh3+=$.sh3}),Object.entries(u).sort(([$],[D])=>$.localeCompare(D)).map(([$,D])=>({date:$,sh1:D.sh1,sh2:D.sh2,sh3:D.sh3,total:D.sh1+D.sh2+D.sh3}))}async function f(){try{const $=await fetch(`${S}/dashboard/recent-PMCStore.schedules`);if($.ok)return await $.json()}catch($){console.error("Error fetching recent PMCStore.schedules",$)}const u={};return e.schedules.forEach($=>{u[$.date]||(u[$.date]={date:$.date,skus:new Set,total:0,status:$.status}),u[$.date].skus.add($.skuId),u[$.date].total+=$.sh1+$.sh2+$.sh3,$.status==="pending"&&(u[$.date].status="pending")}),Object.values(u).map($=>({...$,skuCount:$.skus.size})).sort(($,D)=>D.date.localeCompare($.date))}function i(u){const{id:$,...D}=u;console.log(`DEBUG: PMCStore.addSKU called with URL: ${S}/master/sku`,D),window.alert(`MENYIMPAN KE API: ${S}/master/sku`),e.safeFetch(`${e.API_BASE}/master/sku`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(D)}).then(N=>N.json()).then(N=>{if(N.error)throw new Error(N.error);return e.loadMasterDataFromAPI()}).catch(N=>{console.error("Error adding SKU",N),alert(N.message)})}function t(u,$){e.safeFetch(`${e.API_BASE}/master/sku/${u}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify($)}).then(D=>{if(!D.ok)throw new Error("Gagal update SKU");return e.loadMasterDataFromAPI()}).catch(D=>{console.error("Error updating SKU",D),alert(D.message)})}function w(u){e.safeFetch(`${e.API_BASE}/master/sku/${u}`,{method:"DELETE"}).then($=>{if(!$.ok)throw new Error("Gagal menghapus SKU");return e.loadMasterDataFromAPI()}).catch($=>{console.error("Error deleting SKU",$),alert($.message)})}function C(u,$){const D=e.skuList.find(z=>z.id===u||z.code===u),N=D?D.id:u,F={materialName:$.name,oracleCode:$.oracleCode||"",coefficient:$.coefficient,uom:$.uom,rounding:$.rounding||"ceiling",line:$.line||null};e.safeFetch(`${e.API_BASE}/master/bom/${N}/component`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(F)}).then(z=>{if(!z.ok)throw new Error("Gagal menambah komponen BOM");return e.loadMasterDataFromAPI()}).catch(z=>{console.error("Error adding BOM",z),alert(z.message)})}function g(u,$,D){const N=e.bomData.find(F=>F.skuId===u);if(N&&N.components[$]){const F=N.components[$].id;if(!F)return;const z={materialName:D.name,oracleCode:D.oracleCode||"",coefficient:D.coefficient,uom:D.uom,rounding:D.rounding||"ceiling",line:D.line||null};e.safeFetch(`${e.API_BASE}/master/bom/component/${F}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(z)}).then(q=>{if(!q.ok)throw new Error("Gagal update BOM");return e.loadMasterDataFromAPI()}).catch(q=>{console.error("Error updating BOM",q),alert(q.message)})}}function L(u,$){const D=e.bomData.find(N=>N.skuId===u);if(D){const N=D.components[$].id;if(!N)return;e.safeFetch(`${e.API_BASE}/master/bom/component/${N}`,{method:"DELETE"}).then(F=>{if(!F.ok)throw new Error("Gagal menghapus BOM");return e.loadMasterDataFromAPI()}).catch(F=>{console.error("Error deleting BOM",F),alert(F.message)})}}function H(u){e.schedules.push(...u),e.emit("scheduleChanged"),e.safeFetch(`${e.API_BASE}/schedule/import`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({items:u})}).then($=>{if($.ok)return $.json();throw new Error("Failed to save PMCStore.schedules")}).then($=>{if($&&$.length>0){const D=e.schedules.length-u.length;$.forEach((N,F)=>{e.schedules[D+F]&&(e.schedules[D+F].id=N.id)})}console.log("✅ Schedules saved to database")}).catch($=>{console.warn("⚠️ Failed to persist PMCStore.schedules to DB:",$.message)})}function A(u,$,D){if(e.schedules[u]){e.schedules[u][$]=D,e.emit("scheduleChanged");const N=e.schedules[u];N.id&&e.safeFetch(`${e.API_BASE}/schedule/${N.id}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({[$]:D})}).catch(F=>console.warn("⚠️ Failed to update schedule in DB:",F.message))}}function M(u){let $=-1;if(typeof u=="string"?$=e.schedules.findIndex(D=>D.id===u):$=u,$>=0&&e.schedules[$]){const D=e.schedules[$];e.schedules.splice($,1),e.emit("scheduleChanged"),D.id&&e.safeFetch(`${e.API_BASE}/schedule/${D.id}`,{method:"DELETE"}).then(N=>{N.ok?console.log("✅ Schedule deleted from database"):console.warn("⚠️ Failed to delete schedule from DB")}).catch(N=>console.warn("⚠️ Failed to delete schedule from DB:",N.message))}}function O(u){e.schedules.forEach($=>{$.date===u&&($.status="converted")}),e.emit("scheduleChanged")}function j(u){const $=e.warehouseInventory.find(D=>D.material===u&&D.palletsAvailable>0);return $&&$.qtyPerPallet?Number($.qtyPerPallet)||1:Number(e.palletQtyMap[u])||1}function R(u,$){e.palletQtyMap[u]=$,e.emit("palletChanged"),e.safeFetch(`${e.API_BASE}/master/pallet-qty/${encodeURIComponent(u)}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({qtyPerPallet:$})}).catch(D=>console.error("Error updating pallet qty",D))}function J(){return{...e.palletQtyMap||{}}}function W(){return[...e.linePerSku||[]]}function G(u){return e.linePerSku.filter($=>$.skuId===u).map($=>$.line)}function K(u){return e.linePerSku.filter($=>$.line===u).map($=>$.skuId)}function Q(u,$){if(e.linePerSku.find(z=>z.skuId===u&&z.line===$))return!1;e.linePerSku.push({skuId:u,line:$}),e.emit("linePerSkuChanged");const N=e.skuList.find(z=>z.id===u||z.code===u),F=N?N.id:u;return e.safeFetch(`${e.API_BASE}/master/line-sku`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({skuId:F,line:$})}).catch(z=>console.error("Error adding line mapping",z)),!0}function ee(u,$){const D=e.skuList.find(F=>F.id===u||F.code===u),N=D?D.id:u;e.safeFetch(`${e.API_BASE}/master/line-sku/${N}/${$}`,{method:"DELETE"}).then(F=>{if(!F.ok)throw new Error("Gagal menghapus line mapping");return e.loadMasterDataFromAPI()}).catch(F=>{console.error("Error deleting line mapping",F),alert(F.message)})}function U(u){return u==null?"0":u.toLocaleString("id-ID")}function X(u){if(!u)return"-";let $;if(u instanceof Date)$=u;else if(typeof u=="string"){const D=u.includes("T")?u:u+"T00:00:00";$=new Date(D)}else $=new Date(u);return isNaN($.getTime())?"Invalid Date":$.toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"})}function _(u){if(!u)return"";const $=new Date(u);return isNaN($.getTime())?"":$.toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit",hour12:!1})}function Z(u,$=2){return typeof u!="number"?"0":u%1===0?U(u):u.toFixed($)}async function te(u={}){try{const $=new URLSearchParams;u.material&&u.material!=="ALL"&&$.append("material",u.material),u.block&&u.block!=="ALL"&&$.append("block",u.block),u.row&&u.row!=="ALL"&&$.append("row",u.row),u.startDate&&$.append("startDate",u.startDate),u.endDate&&$.append("endDate",u.endDate),u.line&&u.line!=="ALL"&&$.append("line",u.line),u.sku&&u.sku!=="ALL"&&$.append("sku",u.sku);const D=$.toString()?`?${$.toString()}`:"",N=await e.safeFetch(`${e.API_BASE}/transit/report/mutation${D}`);if(N.ok){const F=await N.json();e.stockMutations=F.reportList||[],e.transitMutationReportRaw=F,e.emit("mutationsLoaded")}else e.transitMutationReportRaw={reportList:[],summary:{}}}catch($){console.warn("Failed to load stock mutations from API",$),e.transitMutationReportRaw={reportList:[],summary:{}}}}e.getNextBarcodeRange=B,e.getNextMID=T,e.getWarehouseStock=P,e.addWarehouseStock=I,e.deleteWarehouseStock=y,e.getSKU=c,e.getBOM=s,e.getUniqueDates=o,e.getMaterialUOM=n,e.getShiftSummary=l,e.applyRounding=a,e.getStockBalanceForDate=k,e.getMaterialRequirements=d,e.getHourlyDistribution=E,e.getMergedHourlyDistribution=b,e.getStats=v,e.getDailyProduction=m,e.getRecentSchedules=f,e.addSKU=i,e.updateSKU=t,e.deleteSKU=w,e.addBOMComponent=C,e.updateBOMComponent=g,e.deleteBOMComponent=L,e.addSchedules=H,e.updateScheduleCell=A,e.deleteSchedule=M,e.markDateConverted=O,e.getPalletQty=j,e.setPalletQty=R,e.getAllPalletQty=J,e.getLinePerSku=W,e.getLinesForSku=G,e.getSkusForLine=K,e.addLinePerSku=Q,e.deleteLinePerSku=ee,e.formatNumber=U,e.formatDate=X,e.formatTime=_,e.formatDecimal=Z,e.loadStockMutationsFromAPI=te,e._allocateFromWMS=h})(window.PMCStore);(e=>{e.API_BASE,e.emit;async function S(){try{const u=await e.safeFetch(`${e.API_BASE}/production/stock`);if(u.ok){const $=await u.json();let D={};$.forEach(N=>{D[N.line]||(D[N.line]={}),D[N.line][N.materialName]={qty:N.qtyPallets,pcs:parseFloat(N.pcs||0)}}),e.lineStock=D,e.emit("stockChanged")}}catch(u){console.warn("Failed to load line stock",u)}}async function B(){try{const u=await e.safeFetch(`${e.API_BASE}/production/barcodes`);if(u.ok){const $=await u.json();e.lineBarcodes=$.map(D=>({...D,material:D.materialName}))}}catch(u){console.warn("Failed to load line barcodes",u)}}async function T(){try{const u=await e.safeFetch(`${e.API_BASE}/production/returns/pending`);if(u.ok){const $=await u.json();e.pendingReturns=$.map(D=>({...D,material:D.materialName})),e.emit("returnsChanged")}}catch(u){console.warn("Failed to load pending returns",u)}}async function P(){try{const u=await e.safeFetch(`${e.API_BASE}/transit/inventory`);if(u.ok){const $=await u.json();e.transitInventory=($||[]).map(D=>({...D,material:D.materialName,rowId:D.blockRowId})),e.emit("transitChanged")}}catch(u){console.warn("Failed to load transit inventory",u)}}function I(){return JSON.parse(JSON.stringify(e.blockLayout))}function y(u){e.blockLayout=JSON.parse(JSON.stringify(u)),e.emit("layoutChanged");const $=u.map(D=>({blockCode:D.blockCode||D.id,skuCategories:D.skuCategories||[],rows:D.rows.map(N=>({rowNumber:N.rowNumber||N.id,materialName:N.material,maxPallets:N.maxPallets,assignedLines:N.lines||N.assignedLines||[],isFlexible:N.isFlexible||!1}))}));e.safeFetch(`${e.API_BASE}/master/block-layout`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({layout:$})}).then(D=>{if(!D.ok)throw new Error("Failed to save layout to DB");return e.loadTransitLayoutFromAPI()}).catch(D=>{console.error(D),alert("Opsi simpan gagal ke database: "+D.message)})}function c(u){if(!e.stockChecks[u])e.stockChecks[u]={blocks:e.blockLayout.map($=>({id:$.id,rows:$.rows.filter(D=>D.material!=="").map(D=>({id:D.id,material:D.material,maxPallets:D.maxPallets,pallets:Array.from({length:D.maxPallets},()=>"")}))}))};else{const $=e.stockChecks[u].blocks;e.blockLayout.forEach(D=>{let N=$.find(F=>F.id===D.id);N||(N={id:D.id,rows:[]},$.push(N)),N.items&&!N.rows&&(N.rows=[],delete N.items),N.rows||(N.rows=[]),D.rows.forEach(F=>{if(F.material!==""){let z=N.rows.find(q=>q.id===F.id);if(!z)N.rows.push({id:F.id,material:F.material,maxPallets:F.maxPallets,pallets:Array.from({length:F.maxPallets},()=>"")});else if(z.material=F.material,z.maxPallets=F.maxPallets,z.pallets.length<F.maxPallets){const q=F.maxPallets-z.pallets.length;z.pallets.push(...Array.from({length:q},()=>""))}else z.pallets.length>F.maxPallets&&(z.pallets.length=F.maxPallets)}}),N.rows=N.rows.filter(F=>D.rows.some(z=>z.id===F.id&&z.material!=="")),N.rows.sort((F,z)=>F.id-z.id)}),e.stockChecks[u].blocks=$.filter(D=>e.blockLayout.some(N=>N.id===D.id)),e.stockChecks[u].blocks.sort((D,N)=>{const F=e.blockLayout.find(V=>V.id===D.id),z=e.blockLayout.find(V=>V.id===N.id),q=F&&F.blockCode?F.blockCode:999,Y=z&&z.blockCode?z.blockCode:999;return q-Y})}return e.stockChecks[u]}function s(u,$){e.stockChecks[u]={blocks:JSON.parse(JSON.stringify($))};const D=[];$.forEach(N=>{(N.rows||[]).forEach(F=>{F.id&&F.pallets&&F.pallets.forEach((z,q)=>{z!==""&&z!==null&&z!==void 0&&D.push({blockRowId:F.id,palletIndex:q,quantity:String(z)})})})}),e.safeFetch(`${e.API_BASE}/transit/stock-check/${u}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({entries:D})}).then(async N=>{if(N.ok)await e.loadTransitInfoFromAPI(),typeof e.loadStockMutationsFromAPI=="function"&&await e.loadStockMutationsFromAPI(),e.emit("transitChanged"),e.emit("stockChanged");else{const F=await N.json();console.warn("Failed to save stock check to API:",F)}}).catch(N=>console.error("Error saving stock check:",N))}const o={};async function n(){return o.transitInfo||(o.transitInfo=(async()=>{try{const[u,$,D]=await Promise.all([e.safeFetch(`${e.API_BASE}/transit/info?t=${Date.now()}`),e.safeFetch(`${e.API_BASE}/transit/used-barcodes`),e.safeFetch(`${e.API_BASE}/transit/inventory`)]);if(u.ok&&(e.transitInfoCache=await u.json(),e.transitStock={},e.transitInfoCache.blocks&&e.transitInfoCache.blocks.forEach(N=>{e.transitStock[N.id]={},N.rows.forEach(F=>{e.transitStock[N.id][F.id]={material:F.material,qty:F.qty,pcs:F.qty*e.getPalletQty(F.material)}})})),$.ok){const N=await $.json();Array.isArray(N)&&N.forEach(F=>e.usedBarcodes.add(F.barcode))}if(D.ok){const N=await D.json();e.transitInventory=(N||[]).map(F=>({...F,material:F.materialName,rowId:F.blockRowId})),e.emit("transitChanged")}}catch(u){console.warn("Error fetching transit info:",u)}finally{delete o.transitInfo}})()),o.transitInfo}async function l(){try{const u=await e.safeFetch(`${e.API_BASE}/master/material-receh`);if(u.ok){const $=await u.json();e.materialReceh=$.map(D=>D.materialName),e.emit("configChanged")}}catch(u){console.warn("Error fetching material receh list:",u)}}async function a(u,$=1,D="-",N=null,F="Gudang -> Transit",z="-"){try{const Y=await(await e.safeFetch(`${e.API_BASE}/transit/receive`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({material:u,qtyPallet:$,barcode:D,actualPcs:N,source:F,supplier:z})})).json();return Y.success?(await e.loadTransitInfoFromAPI(),e.usedBarcodes.add(D),e.emit("transitChanged"),Y):{success:!1,message:Y.message||"Gagal tersimpan di database"}}catch(q){return console.error("Transit API error:",q),{success:!1,message:q.message}}}function r(u,$=1){const D={},N=e.activeDeliveries.filter(q=>q.status==="preparing"||q.status==="delivering");for(const q of N)if(q.scans){for(const Y of q.scans)if(Y.targetBlockRowId&&!e.usedBarcodes.has(Y.barcode)){const V=Y.qtyPallet||1;D[Y.targetBlockRowId]=(D[Y.targetBlockRowId]||0)+V}}let F=[];for(const q of e.blockLayout)for(const Y of q.rows)if(!Y.isFlexible&&Y.material===u){e.transitStock[q.id]||(e.transitStock[q.id]={}),e.transitStock[q.id][Y.id]||(e.transitStock[q.id][Y.id]={material:null,qty:0});const V=e.transitStock[q.id][Y.id],ae=V.qty,ne=D[Y.id]||0,oe=ae+ne;(V.material===u||V.material===null||V.qty===0)&&F.push({block:q,row:Y,qty:oe,physicalQty:ae,reservedQty:ne,maxPallets:Y.maxPallets})}if(F.length===0)return null;F.sort((q,Y)=>q.qty-Y.qty);const z=q=>{const Y=q.block.blockCode!==void 0&&q.block.blockCode!==null?q.block.blockCode:q.block.id?q.block.id.split("-")[0]:"?",V=q.row.rowNumber!==void 0&&q.row.rowNumber!==null?q.row.rowNumber:q.row.id?q.row.id.split("-")[0]:"?";return{blockId:Y,rowId:V,_originalBlockId:q.block.id,_originalRowId:q.row.id}};for(const q of F)if(q.qty+$<=q.maxPallets)return{...z(q),isFull:!1};return{...z(F[0]),isFull:!0}}async function k(u,$=1,D=null,N=null){try{const z=await(await e.safeFetch(`${e.API_BASE}/transit/take`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({material:u,qty:$,line:D,skuId:N})})).json();return z.success?(await e.loadTransitInfoFromAPI(),e.emit("transitChanged"),z):{success:!1,message:z.message||"Gagal tersimpan di database"}}catch(F){return console.error("Take API error:",F),{success:!1,message:F.message}}}function h(){return e.transitInfoCache}function p(u={}){return e.transitMutationReportRaw||{reportList:[],summary:{}}}function d(){return e.lineMutationReportRaw||{reportList:[]}}function x(u){if(!u)return u;let $=u.compositeKey;!$&&u.date&&u.shiftKey&&u.slotId&&($=`${u.date}_${u.shiftKey}_${u.slotId}`);const D=(u.items||[]).map(N=>{const F=(u.scans||[]).filter(z=>z.deliveryItemId===N.id).map(z=>({...z,barcode:z.barcode,pcs:parseFloat(z.pcs)||0,qtyPallet:parseFloat(z.qtyPallet)||0}));return{...N,material:N.materialName||N.material,required:parseFloat(N.requiredPallets||N.required||0),scanned:parseFloat(N.scannedPallets||N.scanned||0),scans:F,details:[]}});return{...u,compositeKey:$,items:D}}async function E(){return o.deliveries||(o.deliveries=(async()=>{try{const u=await e.safeFetch(`${e.API_BASE}/delivery`);if(u.ok){const $=await u.json();Array.isArray($)?e.activeDeliveries=$.map(x):e.activeDeliveries=[],e.emit("deliveryChanged")}}catch(u){console.warn("Error fetching active deliveries",u)}finally{delete o.deliveries}})()),o.deliveries}async function b(u,$,D,N=!1){const F=`${u}_${$}_${D}`;let z=e.activeDeliveries.find(V=>V.compositeKey===F);if(z&&!N)return z;const q=await e.getHourlyDistribution(u),Y=[];(Array.isArray(q)?q:[]).forEach(V=>{const ae=V.slots[$]&&V.slots[$][D-1];if(ae&&(ae.details&&ae.details.length>0||ae.pallets>0)){let ne=0;if(ae.details&&ae.details.length>0)ne=ae.details.length;else{const oe=e.getPalletQty(V.name);ne=oe>0?Math.ceil(ae.pallets/oe):0}ne>0&&Y.push({material:V.name,required:ne})}});try{const V=N?`/delivery/${encodeURIComponent(F)}/refresh`:"/delivery/create",ae=await e.safeFetch(`${e.API_BASE}${V}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({date:u,shiftKey:$,slotId:parseInt(D),items:Y})});if(ae.ok){const ne=await ae.json();return await E(),e.activeDeliveries.find(oe=>oe.compositeKey===F)||x(ne)}}catch(V){console.error("Delivery API Error:",V)}return null}async function v(u,$,D){return b(u,$,D,!0)}function m(){return e.activeDeliveries}async function f(u,$,D="-",N=1,F="",z=null){try{let q=0;D&&D!=="-"?q=1:(q=e._allocateFromWMS($,N).batches.reduce((ne,oe)=>ne+oe.pallets,0),q===0&&(q=1));const V=await(await e.safeFetch(`${e.API_BASE}/delivery/${encodeURIComponent(u)}/scan`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({material:$,barcode:D,qtyPallet:q,pcs:N,supplier:F,targetBlockRowId:z})})).json();return V.success&&await e.loadActiveDeliveriesFromAPI(),V}catch(q){return console.error("Scan delivery error:",q),{success:!1,message:q.message}}}function i(u,$,D){if($<=0)return[];let N=[];if(D&&D!=="-"){const F=e.warehouseInventory.findIndex(z=>z.material===u&&z.palletsAvailable>0&&(z.barcodes&&z.barcodes.includes(D)||z.barcodeStart===D||z.barcode===D));if(F!==-1){let z=Math.min(e.warehouseInventory[F].palletsAvailable,$);N.push({...e.warehouseInventory[F],palletsAvailable:z,id:null}),e.warehouseInventory[F].palletsAvailable-=z,e.warehouseInventory[F].palletsAvailable<=0&&e.warehouseInventory.splice(F,1)}}else{let F=$;for(let z=0;z<e.warehouseInventory.length&&F>0;z++){let q=e.warehouseInventory[z];if(q.material===u&&q.palletsAvailable>0){let Y=Math.min(q.palletsAvailable,F);N.push({...q,palletsAvailable:Y,id:null}),F-=Y,q.palletsAvailable-=Y}}e.warehouseInventory=e.warehouseInventory.filter(z=>z.palletsAvailable>0)}return e.emit("warehouseStockChanged"),N}async function t(u){try{const D=await(await e.safeFetch(`${e.API_BASE}/delivery/${encodeURIComponent(u)}/validate`,{method:"POST",headers:{"Content-Type":"application/json"}})).json();return D.success&&(await e.loadActiveDeliveriesFromAPI(),await e.loadWarehouseStockFromAPI(),await e.loadTransitInfoFromAPI()),D}catch($){return console.error("Validate delivery error:",$),{success:!1,message:$.message}}}async function w(u){if(!u||u==="-")return!1;try{const $=await e.safeFetch(`${e.API_BASE}/delivery/barcode-check/${encodeURIComponent(u)}`);if($.ok){const D=await $.json();if(D.found&&D.data)return D.data}}catch($){console.error("Barcode check fail:",$)}return!1}async function C(u,$,D="-"){if(D&&D!=="-"&&e.usedBarcodes.has(D))return{success:!1,message:`Barcode ${D} sudah pernah diterima di area transit. Tidak bisa digunakan lagi.`};let N="-",F=0;if(D&&D!=="-"){const q=await w(D);if(!q)return{success:!1,message:`Barcode ${D} tidak ada di pengiriman aktif dari gudang.`};F=1,q.scan&&q.scan.supplier&&(N=q.scan.supplier)}else{const q=_allocateFromWMS(u,$);F=q.batches.reduce((Y,V)=>Y+V.pallets,0),F===0&&(F=1),q.batches.length>0&&(N=q.batches[0].supplier)}const z=await e.receiveToTransit(u,F,D,$,"Gudang -> Transit",N);if(z.success){try{await e.safeFetch(`${e.API_BASE}/warehouse/consume`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({material:u,qtyPallet:F,barcode:D})})}catch(ne){console.warn("Gagal memotong stok WMS di backend",ne)}const q=i(u,F,D),Y=new Date,V=Y.toISOString().split("T")[0],ae=Y.toLocaleTimeString("id-ID",{hour12:!1});if(q.forEach(ne=>{e.transitInventory.push({id:"TI-"+Date.now()+"-"+Math.random().toString(36).substr(2,5),material:ne.material,barcode:ne.barcode||ne.barcodeStart||D||"-",mid:ne.mid||"-",dateInGudang:ne.dateIn||"-",dateInTrans:V,timeInTrans:ae,palletsAvailable:ne.palletsAvailable,supplier:ne.supplier||"-",blockId:z.blockId||null,rowId:z.rowId||null})}),z.qtyPallet=F,D&&D!=="-"){e.usedBarcodes.add(D);const ne=await w(D);let oe=!1,se=0;if(ne&&ne.delivery){const de=e.activeDeliveries.find(ie=>ie.id===ne.delivery.id);if(de&&de.items){let ie=0,pe=0;de.items.forEach(ce=>{pe+=ce.required||ce.planned||0,ce.scans&&ce.scans.forEach(me=>{me.barcode&&me.barcode!=="-"&&e.usedBarcodes.has(me.barcode)&&ie++})}),se=pe-ie,pe>0&&ie>=pe&&(de.status="completed",oe=!0,e.emit("deliveryChanged"))}}z.deliveryCompleted=oe,z.remainingPallets=se}}return z}function g(){return e.lineStock}function L(u){return u?e.lineBarcodes.filter($=>$.line===u):e.lineBarcodes}async function H(u,$,D,N){try{const z=await(await e.safeFetch(`${e.API_BASE}/production/receive`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({line:u,material:$,barcode:D,pcs:N})})).json();return z.success&&(await e.loadTransitInfoFromAPI(),await e.loadLineStockFromAPI(),await e.loadLineBarcodesFromAPI()),z}catch(F){return console.error("Receive to line error:",F),{success:!1,message:F.message}}}async function A(u,$,D,N){try{const z=await(await e.safeFetch(`${e.API_BASE}/production/receive-partial`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({line:u,material:$,barcode:D,pcs:N})})).json();return z.success&&(await e.loadTransitInfoFromAPI(),await e.loadLineStockFromAPI(),await e.loadLineBarcodesFromAPI()),z}catch(F){return console.error("Receive partial to line error:",F),{success:!1,message:F.message}}}async function M(u,$,D,N){try{const z=await(await e.safeFetch(`${e.API_BASE}/production/return`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({barcode:u,pcs:$,targetBlockRowId:D,condition:N})})).json();return z.success&&(e.usedBarcodes.delete(u),await e.loadLineStockFromAPI(),await e.loadLineBarcodesFromAPI(),await e.loadPendingReturnsFromAPI()),z}catch(F){return console.error("Return from line error:",F),{success:!1,message:F.message}}}async function O(u,$,D,N){try{const z=await(await e.safeFetch(`${e.API_BASE}/production/reject`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({line:u,materialName:$,pcs:D,reason:N})})).json();return z.success,z}catch(F){return console.error("Reject from line error:",F),{success:!1,message:F.message}}}async function j(u={}){try{const $=new URLSearchParams;u.line&&$.append("line",u.line);const D=await e.safeFetch(`${e.API_BASE}/production/opname?${$.toString()}`);if(!D.ok)throw new Error("API fetch error");return await D.json()}catch($){return console.error("Get line opnames error:",$),[]}}async function R(u){try{const D=await(await e.safeFetch(`${e.API_BASE}/production/opname`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)})).json();return D.success&&await e.loadLineStockFromAPI(),D}catch($){return console.error("Save line opname error:",$),{success:!1,message:$.message}}}async function J(u,$,D,N){try{const z=await(await e.safeFetch(`${e.API_BASE}/production/opname/${encodeURIComponent(u)}/item/${encodeURIComponent($)}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({newQtyPhysical:D,editedBy:N})})).json();return z.success&&await e.loadLineStockFromAPI(),z}catch(F){return console.error("Update opname item error:",F),{success:!1,message:F.message}}}async function W(u=""){try{const $=await e.safeFetch(`${e.API_BASE}/production/reject?date=${u}`);if(!$.ok)throw new Error("API fetch error");return await $.json()}catch($){return console.error("Get line rejects error:",$),[]}}async function G(u,$,D){try{const F=await(await e.safeFetch(`${e.API_BASE}/production/reject/${encodeURIComponent(u)}/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:$,finalPcs:D})})).json();return F.success&&(await e.loadLineStockFromAPI(),await e.loadLineBarcodesFromAPI()),F}catch(N){return console.error("Verify line reject error:",N),{success:!1,message:N.message}}}async function K(u,$){try{const N=await(await e.safeFetch(`${e.API_BASE}/production/returns/${encodeURIComponent(u)}/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:$})})).json();return N.success&&(await e.loadPendingReturnsFromAPI(),await e.loadTransitInfoFromAPI(),await e.loadLineStockFromAPI(),await e.loadLineBarcodesFromAPI()),N}catch(D){return console.error("Verify return error:",D),{success:!1,message:D.message}}}async function Q(u={},$=1,D=50){try{const N=new URLSearchParams;u.material&&N.append("material",u.material),u.startDate&&N.append("startDate",u.startDate),u.endDate&&N.append("endDate",u.endDate),u.line&&N.append("line",u.line),N.append("page",String($)),N.append("limit",String(D));const F=await e.safeFetch(`${e.API_BASE}/production/mutations?${N.toString()}`);if(F.ok){const z=await F.json();e.lineMutations=z.data||z||[],e.emit("lineMutationsLoaded")}}catch(N){console.error("Failed to load line mutations from API",N)}}async function ee(u={}){try{const $=new URLSearchParams;u.material&&$.append("material",u.material),u.startDate&&$.append("startDate",u.startDate),u.endDate&&$.append("endDate",u.endDate),u.line&&$.append("line",u.line);const D=await e.safeFetch(`${e.API_BASE}/production/report/mutation?${$.toString()}`);if(D.ok){const N=await D.json();e.lineMutationReportRaw=N||{reportList:[]},e.emit("lineMutationReportLoaded")}}catch($){console.error("Failed to load line mutation report:",$),e.lineMutationReportRaw={reportList:[]}}}async function U(u,$,D,N){try{const z=await(await e.safeFetch(`${e.API_BASE}/production/return-sisa`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({line:u,materialName:$,pcs:D,targetBlockRowId:N})})).json();return z.success&&(await e.loadLineStockFromAPI(),await e.loadLineBarcodesFromAPI(),await e.loadPendingReturnsFromAPI()),z}catch(F){return console.error("Return sisa from line error:",F),{success:!1,message:F.message}}}async function X(u){try{return await(await e.safeFetch(`${e.API_BASE}/transit/opname`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)})).json()}catch($){return console.error("Save transit opname error:",$),{success:!1,message:$.message}}}async function _(u={}){try{const $=new URLSearchParams;u.blockId&&$.append("blockId",u.blockId);const D=await e.safeFetch(`${e.API_BASE}/transit/opname?${$.toString()}`);if(!D.ok)throw new Error("API fetch error");return await D.json()}catch($){return console.error("Get transit opnames error:",$),[]}}async function Z(u,$,D){try{return await(await e.safeFetch(`${e.API_BASE}/transit/opname/${encodeURIComponent(u)}/item/${encodeURIComponent($)}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({newQtyPhysical:D})})).json()}catch(N){return console.error("Update transit opname item error:",N),{success:!1,message:N.message}}}async function te(u={}){try{const $=new URLSearchParams;u.startDate&&$.append("startDate",u.startDate),u.endDate&&$.append("endDate",u.endDate),u.area&&$.append("area",u.area);const D=await e.safeFetch(`${e.API_BASE}/opname/recap?${$.toString()}`);if(!D.ok)throw new Error("API fetch error");return await D.json()}catch($){return console.error("Get opname recap error:",$),{lines:[],rows:[]}}}e.loadLineMutationsFromAPI=Q,e.loadLineMutationReportFromAPI=ee,e.loadLineStockFromAPI=S,e.loadLineBarcodesFromAPI=B,e.loadPendingReturnsFromAPI=T,e.loadTransitInventoryFromAPI=P,e.getBlockLayout=I,e.saveBlockLayout=y,e.getStockCheck=c,e.saveStockCheck=s,e.loadTransitInfoFromAPI=n,e.loadMaterialRecehFromAPI=l,e.receiveToTransit=a,e.predictTransitAllocation=r,e.takeFromTransit=k,e.getTransitInfo=h,e.getMutationReport=p,e.getLineMutationReport=d,e.loadActiveDeliveriesFromAPI=E,e.getOrCreateDelivery=b,e.refreshDelivery=v,e.getActiveDeliveries=m,e.loadActiveDeliveriesFromAPI=E,e.scanDeliveryItem=f,e.validateDelivery=t,e.isBarcodeInActiveDelivery=w,e.receiveAndConsumeWMS=C,e.getLineStock=g,e.getLineBarcodes=L,e.receiveToLine=H,e.receivePartialToLine=A,e.returnFromLine=M,e.returnSisaFromLine=U,e.rejectFromLine=O,e.getLineRejects=W,e.verifyLineReject=G,e.verifyReturn=K,e.saveLineOpname=R,e.getLineOpnames=j,e.updateOpnameItem=J,e.saveTransitOpname=X,e.getTransitOpnames=_,e.updateTransitOpnameItem=Z,e.getOpnameRecap=te})(window.PMCStore);(e=>{e.API_BASE,e.emit,e.safeFetch;async function S(){try{const m=await e.safeFetch(`${e.API_BASE}/transit/outbound/pending`);m.ok&&(e.transitOutboundPending=await m.json(),e.emit("outboundPendingChanged"))}catch(m){console.warn("Error fetching transit outbound pending:",m)}}async function B(m,f,i=null){try{const w=await(await e.safeFetch(`${e.API_BASE}/transit/outbound`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({barcode:m,destination:f,targetLine:i})})).json();return w.success&&(await e.loadTransitInfoFromAPI(),await e.loadTransitOutboundPendingFromAPI(),e.emit("stockChanged")),w}catch(t){return console.error("Request transit outbound error:",t),{success:!1,message:t.message}}}async function T(m,f){try{const t=await(await e.safeFetch(`${e.API_BASE}/warehouse/outbound`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({barcode:m,destination:f})})).json();return t.success&&(await e.loadWarehouseStockFromAPI(),await e.loadTransitOutboundPendingFromAPI(),e.emit("stockChanged")),t}catch(i){return console.error("Request warehouse outbound error:",i),{success:!1,message:i.message}}}async function P(m,f){try{const t=await(await e.safeFetch(`${e.API_BASE}/transit/outbound/${encodeURIComponent(m)}/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:f})})).json();return t.success&&(await e.loadTransitOutboundPendingFromAPI(),await e.loadWarehouseStockFromAPI(),await e.loadTransitInfoFromAPI(),e.emit("stockChanged")),t}catch(i){return console.error("Verify transit outbound error:",i),{success:!1,message:i.message}}}function I(m){return e.externalOnhand[m]||{stock:{},barcodes:[]}}function y(m){const f=e.schedules.filter(t=>t.date===m),i={};return f.forEach(t=>{const w=e.getBOM(t.skuId);w&&w.components.forEach(C=>{const g=t.line+"_"+C.name;i[g]||(i[g]={line:t.line,material:C.name,sh1:0,sh2:0,sh3:0,buffer:0});const L=e.applyRounding(t.sh1*C.coefficient,C.rounding),H=e.applyRounding(t.sh2*C.coefficient,C.rounding),A=e.applyRounding(t.sh3*C.coefficient,C.rounding),M=(t.sh1>0?1:0)+(t.sh2>0?1:0)+(t.sh3>0?1:0),O=M===0?1:M,R=(t.sh1+t.sh2+t.sh3)/O/7*2,J=e.applyRounding(R*C.coefficient,C.rounding);i[g].sh1+=L,i[g].sh2+=H,i[g].sh3+=A,i[g].buffer+=J})}),Object.values(i)}function c(){e.getTransitInfo();const m={};for(const f in e.transitStock)for(const i in e.transitStock[f]){const t=e.transitStock[f][i];if(!t.material||t.qty<=0)continue;const w=e.blockLayout.find(C=>String(C.id)===String(f));if(w){const C=w.rows.find(g=>String(g.id)===String(i));if(C&&C.lines&&C.lines.length>0)C.lines.forEach(g=>{const L=g+"_"+t.material;m[L]||(m[L]={qty:0,pcs:0}),m[L].qty+=t.qty,m[L].pcs+=t.pcs||0});else{const g="UNASSIGNED_"+t.material;m[g]||(m[g]={qty:0,pcs:0}),m[g].qty+=t.qty,m[g].pcs+=t.pcs||0}}}return m}function s(){const m=new Date;m.getHours()*60+m.getMinutes()<420&&m.setDate(m.getDate()-1);const f=m.getFullYear(),i=String(m.getMonth()+1).padStart(2,"0"),t=String(m.getDate()).padStart(2,"0");return`${f}-${i}-${t}`}async function o(m){const f=m||s();let i=[];try{i=y(f)}catch(g){console.warn("Priority lineReqs error:",g)}const t={};i.forEach(g=>{t[g.material]||(t[g.material]={buffer:0,hasSchedule:!1}),t[g.material].buffer+=g.buffer,(g.sh1>0||g.sh2>0||g.sh3>0)&&(t[g.material].hasSchedule=!0)});const w=e.getBlockLayout(),C=[];return w.forEach(g=>{g.rows.forEach(L=>{if(!L.material)return;const H=L.lines&&L.lines.length>0?L.lines:L.assignedLines&&L.assignedLines.length>0?L.assignedLines:[];let A=0,M=!1;if(H.length>0&&H.forEach(te=>{const u=i.find($=>$.line===te&&$.material===L.material);u&&(A+=u.buffer,(u.sh1>0||u.sh2>0||u.sh3>0)&&(M=!0))}),A<=0&&t[L.material]&&(A=t[L.material].buffer,M=t[L.material].hasSchedule),!M||A<=0)return;const O=A,j=Math.ceil(O/2),R=e.getPalletQty(L.material)||1,J=Math.ceil(j/R),W=Math.ceil(O/R),G=j,K=O,Q=e.transitStock,ee=Q[g.id]&&Q[g.id][L.id],U=ee?ee.pcs||(ee.qty||0)*R:0;let X=0;e.activeDeliveries.forEach(te=>{if(te.status==="delivering"||te.status==="preparing"){const u=te.items.find($=>$.material===L.material);u&&(X+=u.scanned*R)}});const _=U<G,Z=U<K&&!_;(_||Z)&&C.push({material:L.material,blockLabel:`${g.blockCode||g.id}.${L.rowNumber||L.id}`,actual:Math.round(U),incoming:Math.round(X),bufferPallets:_?J:W,palletQty:R,status:_?"KRITIS":"WARNING"})})}),C.sort((g,L)=>g.status==="KRITIS"&&L.status!=="KRITIS"?-1:1),C}function n(m){if(!m)return"-";const f=e.warehouseInventory.find(i=>(i.material===m||i.materialName===m)&&i.supplier&&i.supplier!=="-");if(f)return f.supplier;for(const i of e.bomData)if(i.components&&i.components.some(t=>t.name===m)){const t=e.getSKU(i.skuId);if(t&&t.supplierName)return t.supplierName}return"-"}function l(m){const f=e.transitInventory.findIndex(t=>t.id===m);if(f===-1)return{success:!1,message:"Item tidak ditemukan"};const i=e.transitInventory[f];return e.transitStock[i.material]!==void 0&&(e.transitStock[i.material]=Math.max(0,(e.transitStock[i.material]||0)-(i.palletsAvailable||1)),e.transitStock[i.material]===0&&delete e.transitStock[i.material]),e.transitInventory.splice(f,1),e.emit("transitChanged"),{success:!0,message:"Item berhasil dihapus dari Transit"}}async function a(m,f){try{return await(await e.safeFetch(`${e.API_BASE}/transit/relocate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({barcode:m,targetBlockRowId:f})})).json()}catch(i){return{success:!1,message:"Gagal menghubungi server: "+i.message}}}function r(){return e.transitInventory=[],e.transitStock={},e.emit("transitChanged"),{success:!0,message:"Semua stok Transit berhasil dihapus"}}async function k(m,f,i=null,t=null){if(!i||!t)throw new Error("Reconcile requires specific Block and Row.");const w=new Date().toISOString().split("T")[0],C=[{blockRowId:t,palletIndex:0,quantity:String(f)}];try{const g=await e.safeFetch(`${e.API_BASE}/transit/stock-check/${w}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({entries:C})}),L=await g.json();return g.ok?(await e.loadTransitInfoFromAPI(),typeof e.loadStockMutationsFromAPI=="function"&&await e.loadStockMutationsFromAPI(),e.emit("transitChanged"),e.emit("stockChanged"),{success:!0}):{success:!1,message:L.message||"Gagal sinkronisasi"}}catch(g){return console.error("Reconcile error:",g),{success:!1,message:g.message}}}async function h(m,f=1,i=50){try{const t=new URL(`${e.API_BASE}/manual-spb`);m&&t.searchParams.append("status",m),t.searchParams.append("page",f),t.searchParams.append("limit",i);const w=await e.safeFetch(t);if(!w.ok)throw new Error("Gagal mengambil data SPB Manual");const C=await w.json();return C.data||C}catch(t){return console.error("getManualSpbs error:",t),[]}}async function p(m){try{return await(await e.safeFetch(`${e.API_BASE}/manual-spb`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(m)})).json()}catch(f){return console.error("saveManualSpb error:",f),{success:!1,message:f.message}}}async function d(m){try{return await(await e.safeFetch(`${e.API_BASE}/manual-spb/${m}`,{method:"DELETE"})).json()}catch(f){return console.error("deleteManualSpb error:",f),{success:!1,message:f.message}}}async function x(m,f,i,t,w){try{const g=await(await e.safeFetch(`${e.API_BASE}/manual-spb/${m}/process`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({barcode:f,pcs:i,supplier:t,targetBlockRowId:w})})).json();return g.success&&e.emit("deliveryChanged"),g}catch(C){return console.error("scanManualSpbItem error:",C),{success:!1,message:C.message}}}async function E(m){try{const f=await e.safeFetch(`${e.API_BASE}/manual-spb/receive?barcode=${encodeURIComponent(m)}`);return f.ok?await f.json():null}catch(f){return console.error("isBarcodeInActiveManualSpb error:",f),null}}async function b(m,f){try{const t=await(await e.safeFetch(`${e.API_BASE}/manual-spb/receive`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({barcode:m,actualPcs:f})})).json();return t&&t.success&&(await e.loadTransitInfoFromAPI(),e.emit("transitChanged"),e.emit("stockChanged")),t}catch(i){return console.error("receiveManualSpbScan error:",i),{success:!1,message:i.message}}}async function v(m,f){f||(f=e.getLogicalDateStr());const i=await e.getHourlyDistribution(f);let t=0;i&&i.length>0&&i.forEach(H=>{H.slots&&H.slots[m]&&H.slots[m].forEach(A=>{t+=A.pallets||0})});const w=e.activeDeliveries,C=`${f}_${m}`,g=w.filter(H=>!!(H.compositeKey&&H.compositeKey.startsWith(C)||H.date===f&&H.shiftKey===m));let L=0;return g.forEach(H=>{let A=1;if(H.compositeKey){const M=H.compositeKey.split("_");M.length>=3&&(A=parseInt(M[2])||1)}(H.items||[]).forEach(M=>{const O=M.materialName||M.material;let j=0;if(M.scans&&M.scans.forEach(R=>{j+=R.qtyPallet||1}),j>0&&i){const R=i.find(J=>J.name===O);if(R&&R.slots&&R.slots[m]&&R.slots[m][A-1]){const J=R.slots[m][A-1].details||[];let W=0;for(let G=0;G<Math.min(j,J.length);G++)W+=J[G].qty||0;if(j>J.length&&J.length>0){const G=(R.slots[m][A-1].pallets||0)/J.length;W+=(j-J.length)*G}L+=W}}})}),t>0?Math.round(L/t*100):0}e.getManualSpbs=h,e.saveManualSpb=p,e.deleteManualSpb=d,e.scanManualSpbItem=x,e.isBarcodeInActiveManualSpb=E,e.receiveManualSpbScan=b,e.calculateShiftProgress=v,e.loadTransitOutboundPendingFromAPI=S,e.requestTransitOutbound=B,e.requestWarehouseOutbound=T,e.verifyTransitOutbound=P,e.getExternalOnhand=I,e.getLineMaterialRequirements=y,e.getTransitStockPerLine=c,e.getLogicalDateStr=s,e.getPriorityAlerts=o,e.getSupplierForMaterial=n,e.deleteTransitInventoryItem=l,e.relocateTransitPallet=a,e.deleteAllTransitInventory=r,e.reconcileStock=k})(window.PMCStore);Ee.logAuditActivity=async(e,S,B=null)=>{try{const T=localStorage.getItem("pmc_current_user")||"Sistem / Anonymous";await fetch(`${Ee.API_BASE}/audit/log`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({user:T,module:e,action:S,details:B})})}catch(T){console.error("Failed to push audit log:",T)}};const we=window.PMCStore;we.loadMasterDataFromAPI();we.loadSchedulesFromAPI();we.loadStockMutationsFromAPI&&we.loadStockMutationsFromAPI();we.loadMaterialRecehFromAPI&&we.loadMaterialRecehFromAPI();const Me=(()=>{const e={SH1:[{id:1,label:"07:30 - 08:30",startMins:450,endMins:510},{id:2,label:"09:00 - 10:00",startMins:540,endMins:600},{id:3,label:"10:30 - 11:30",startMins:630,endMins:690},{id:4,label:"13:00 - 14:00",startMins:780,endMins:840}],SH2:[{id:1,label:"15:30 - 16:30",startMins:930,endMins:990},{id:2,label:"17:00 - 17:30",startMins:1020,endMins:1050},{id:3,label:"19:30 - 20:30",startMins:1170,endMins:1230},{id:4,label:"21:00 - 22:00",startMins:1260,endMins:1320}],SH3:[{id:1,label:"23:30 - 00:30",startMins:1410,endMins:30},{id:2,label:"01:00 - 02:00",startMins:60,endMins:120},{id:3,label:"03:30 - 04:30",startMins:210,endMins:270},{id:4,label:"05:00 - 06:00",startMins:300,endMins:360}]},S={SH1:[{id:1,label:"07:30 - 08:30",startMins:450,endMins:510},{id:2,label:"09:00 - 10:00",startMins:540,endMins:600},{id:3,label:"10:30 - 11:30",startMins:630,endMins:690}],SH2:[{id:1,label:"12:30 - 13:30",startMins:750,endMins:810},{id:2,label:"14:00 - 15:00",startMins:840,endMins:900},{id:3,label:"15:30 - 16:30",startMins:930,endMins:990}],SH3:[{id:1,label:"17:30 - 18:00",startMins:1050,endMins:1080},{id:2,label:"19:30 - 20:30",startMins:1170,endMins:1230},{id:3,label:"21:00 - 22:30",startMins:1260,endMins:1350}]},B={SH1:{start:420,end:900},SH2:{start:900,end:1380},SH3:{start:1380,end:420}},T={SH1:{start:420,end:720},SH2:{start:720,end:1020},SH3:{start:1020,end:1380}};function P(n){return n?new Date(n+"T12:00:00").getDay()===6:!1}function I(n){return P(n)?S:e}function y(n){return P(n)?3:4}function c(n){return P(n)?T:B}function s(n,l){const a=c(n);return a.SH3.start>a.SH3.end?l>=a.SH1.start&&l<a.SH1.end?"SH1":l>=a.SH2.start&&l<a.SH2.end?"SH2":"SH3":l>=a.SH1.start&&l<a.SH1.end?"SH1":l>=a.SH2.start&&l<a.SH2.end?"SH2":l>=a.SH3.start&&l<a.SH3.end?"SH3":"SH1"}function o(n){if(!n)return"";const l=new Date(n+"T12:00:00");return["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"][l.getDay()]}return{isSaturday:P,getSlots:I,getGroupCount:y,getShiftRanges:c,detectCurrentShift:s,getDayLabel:o,WEEKDAY_SLOTS:e,SATURDAY_SLOTS:S}})();window.ShiftConfig=Me;const Ae=(()=>{function e({barcodeStart:T,barcodeEnd:P,mid:I,qty:y,materialName:c,dateIn:s,printQty:o=!0}){if(!window.jspdf||!window.jspdf.jsPDF){alert("Library jsPDF belum dimuat. Silakan muat ulang halaman.");return}if(!window.JsBarcode){alert("Library JsBarcode belum dimuat. Silakan muat ulang halaman.");return}const n=T||"",l=P||n,a=n.match(/^(.*?)(\d+)$/),r=l.match(/^(.*?)(\d+)$/);let k=[];if(a&&r&&a[1]===r[1]&&n!==l){const b=a[1],v=parseInt(a[2],10),m=parseInt(r[2],10),f=a[2].length,i=Math.min(v,m),t=Math.max(v,m),w=Math.min(t,i+500);for(let C=i;C<=w;C++)k.push(b+C.toString().padStart(f,"0"))}else k.push(n);const{jsPDF:h}=window.jspdf,p=new h({orientation:"landscape",unit:"mm",format:[60,28]}),d=document.createElement("canvas");for(let b=0;b<k.length;b++){b>0&&p.addPage([60,28],"landscape");const v=k[b];let m=c,f=I,i=y,t=s;if(window.PMCStore){let R=null;Array.isArray(window.PMCStore.transitInventory)&&(R=window.PMCStore.transitInventory.find(J=>J.barcode===v)),!R&&window.PMCStore.getWarehouseStock&&(R=window.PMCStore.getWarehouseStock().find(J=>{if(J.barcode===v||J.barcodeStart===v)return!0;if(J.barcodeStart&&J.barcodeEnd){const W=v.match(/^(.*?)(\d+)$/),G=J.barcodeStart.match(/^(.*?)(\d+)$/),K=J.barcodeEnd.match(/^(.*?)(\d+)$/);if(W&&G&&K&&W[1]===G[1]&&G[1]===K[1]){const Q=parseInt(W[2],10),ee=parseInt(G[2],10),U=parseInt(K[2],10);return Q>=Math.min(ee,U)&&Q<=Math.max(ee,U)}}return!1})),R&&(m=R.material||m,f=R.mid||f,i=R.qty||R.qtyPerPallet||i,t=R.dateIn||t)}JsBarcode(d,v,{format:"CODE128",width:3,height:120,displayValue:!1,margin:0});const w=d.toDataURL("image/png");p.setFont("helvetica","bold"),p.setFontSize(6.5),p.text("No. Barcode",21,3,{align:"center"}),p.addImage(w,"PNG",4,4,34,10.5);const C=v.length;let g=9.5;C>20?g=6:C>15&&(g=7.5),p.setFontSize(g),p.text(v,21,17.5,{align:"center"});let L=(m||"").toUpperCase(),H=8;for(p.setFontSize(H);p.getTextWidth(L)>41&&H>3;)H-=.2,p.setFontSize(H);p.text(L,21,21.5,{align:"center"}),p.setFontSize(5.5),p.text("MID:",51.5,3.5,{align:"center"}),p.setFontSize(5);const A=p.splitTextToSize(f||"-",16);p.text(A,51.5,6.5,{align:"center"}),p.setFontSize(5.5),p.text("QTY:",51.5,13.5,{align:"center"});const M=o?(i||"0").toString():" ";p.setFontSize(M.length>5?10:15),p.text(M,51.5,19,{align:"center"}),p.setFontSize(6.5),p.text(o?"PCS":" ",51.5,22.5,{align:"center"});const O=t?new Date(t).toLocaleString("id-ID",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).replace(/\./g,":"):"-",j=new Date().toLocaleString("id-ID",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).replace(/\./g,":");p.setFont("helvetica","normal"),p.setFontSize(4.5),p.text(`Created Date: ${O}`,2,26.5),p.text(`Print Date: ${j}`,58,26.5,{align:"right"})}p.autoPrint();const x=p.output("bloburl");window.open(x,"_blank")||alert("Pop-up diblokir. Harap izinkan pop-up untuk melihat dan mencetak label.")}function S(){let T=document.getElementById("print-label-modal");return T||(T=document.createElement("div"),T.id="print-label-modal",T.className="modal-backdrop",T.style.display="none",T.style.zIndex="9999",T.innerHTML=`
        <div class="modal" style="max-width: 450px; padding: var(--sp-4);">
          <h3 style="margin-bottom: var(--sp-3);">Cetak Label Barcode Massal</h3>
          <p style="margin-bottom: var(--sp-4); font-size: 0.9rem; color: var(--text-secondary);">
            Cetak rentang barcode menjadi multi-halaman sekaligus.
          </p>
          
          <div class="form-group" style="margin-bottom: var(--sp-3);">
            <label class="form-label">Material</label>
            <input type="text" id="pl-material" class="form-input" readonly disabled style="background: var(--surface-color);">
          </div>
          
          <div style="display: flex; gap: var(--sp-3); margin-bottom: var(--sp-3);">
            <div class="form-group" style="flex: 1;">
              <label class="form-label" id="pl-label-start">Mulai Barcode</label>
              <input type="text" id="pl-barcode-start" class="form-input" style="font-family: monospace; font-weight: bold; color: var(--primary-color);">
            </div>
            <div class="form-group" id="pl-group-end" style="flex: 1;">
              <label class="form-label">Sampai Barcode</label>
              <input type="text" id="pl-barcode-end" class="form-input" style="font-family: monospace; font-weight: bold; color: var(--primary-color);">
            </div>
          </div>
          
          <div class="form-group" style="margin-bottom: var(--sp-3);">
            <label class="form-label">MID (Nomor Batch)</label>
            <input type="text" id="pl-mid" class="form-input" readonly disabled style="background: var(--surface-color);">
          </div>
          
          <div class="form-group" style="margin-bottom: var(--sp-4);">
            <label class="form-label">Opsi QTY</label>
            <div style="display: flex; gap: var(--sp-3);">
              <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                <input type="radio" name="pl_qty_option" value="show" checked> Tampilkan QTY (<span id="pl-qty-val"></span>)
              </label>
              <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                <input type="radio" name="pl_qty_option" value="hide"> Kosongkan QTY
              </label>
            </div>
          </div>
          
          <div style="display: flex; justify-content: flex-end; gap: var(--sp-3);">
            <button class="btn btn-secondary" onclick="document.getElementById('print-label-modal').style.display='none'">Batal</button>
            <button class="btn btn-primary" id="btn-do-print">Generate PDF & Cetak</button>
          </div>
        </div>
      `,document.body.appendChild(T),document.getElementById("btn-do-print").addEventListener("click",()=>{const P=document.querySelector('input[name="pl_qty_option"]:checked').value,I=T.__data,y=document.getElementById("pl-barcode-start").value,s=document.getElementById("pl-group-end").style.display==="none"?y:document.getElementById("pl-barcode-end").value;e({barcodeStart:y,barcodeEnd:s,mid:document.getElementById("pl-mid").value,qty:I.qty,materialName:I.materialName,dateIn:I.dateIn,printQty:P==="show"}),T.style.display="none"})),T}function B(T){const P=S();P.__data=T,document.getElementById("pl-material").value=T.materialName||"";const I=T.barcodeStart||T.barcode||"",y=T.barcodeEnd||T.barcode||"";document.getElementById("pl-barcode-start").value=I,document.getElementById("pl-barcode-end").value=y;const c=document.getElementById("pl-group-end"),s=document.getElementById("pl-label-start");I===y||!y?(c.style.display="none",s.textContent="No. Barcode"):(c.style.display="block",s.textContent="Mulai Barcode"),document.getElementById("pl-mid").value=T.mid||"",document.getElementById("pl-qty-val").textContent=T.qty||"0",document.querySelector('input[name="pl_qty_option"][value="show"]').checked=!0,P.style.display="flex"}return{printLabel:e,showModal:B}})();window.BarcodePrinter=Ae;const Ne=(()=>{let e=!1,S=0;const B=60*1e3;let T=null,P=null;function I(){if(e)return;fetch("/alert.mp3").then(p=>p.arrayBuffer()).then(p=>{const d=window.AudioContext||window.webkitAudioContext;if(d)return y||(y=new d),y.decodeAudioData(p)}).then(p=>{P=p,console.log("[Notifier] MP3 Buffer loaded successfully for background playback")}).catch(p=>console.warn("[Notifier] Failed to preload MP3 buffer:",p));const k=()=>{const p=window.AudioContext||window.webkitAudioContext;if(p){y||(y=new p),y.state==="suspended"&&y.resume();try{const d=y.createOscillator(),x=y.createGain();x.gain.value=0,d.connect(x),x.connect(y.destination),d.start(y.currentTime),d.stop(y.currentTime+.01)}catch{}}"Notification"in window&&Notification.permission==="default"&&Notification.requestPermission(),document.removeEventListener("click",k),document.removeEventListener("touchstart",k),document.removeEventListener("keydown",k)};document.addEventListener("click",k),document.addEventListener("touchstart",k),document.addEventListener("keydown",k);const h=()=>{document.hidden||!document.hasFocus()?r():l()};document.addEventListener("visibilitychange",h),window.addEventListener("blur",h),window.addEventListener("focus",h),setInterval(()=>{(document.hidden||!document.hasFocus())&&r()},B),e=!0,console.log("[Notifier] Module initialized with visibility and continuous MP3 alarm hooks.")}let y=null;function c(){try{const k=window.AudioContext||window.webkitAudioContext;if(!k)return;y||(y=new k);const h=y;h.state==="suspended"&&h.resume();const p=(x,E,b)=>{const v=h.createOscillator(),m=h.createGain();v.connect(m),m.connect(h.destination),v.type="sine",v.frequency.setValueAtTime(x,E),m.gain.setValueAtTime(0,E),m.gain.linearRampToValueAtTime(.8,E+.05),m.gain.exponentialRampToValueAtTime(.001,E+b),v.start(E),v.stop(E+b)},d=h.currentTime;p(784,d,.8),p(523.25,d+.5,1.2)}catch(k){console.warn("[Notifier] Gagal memutar suara chime:",k)}}function s(){c(),setTimeout(()=>{if(!(!P||!y))try{y.state==="suspended"&&y.resume();const k=y.createBufferSource();k.buffer=P,k.connect(y.destination),k.start(0)}catch(k){console.warn("[Notifier] Gagal memutar mp3 via buffer:",k)}},1200)}function o(){const k=document.hidden||!document.hasFocus();!T||!k||(c(),setTimeout(()=>{const h=document.hidden||!document.hasFocus();if(!T||!h)return;const p=()=>{const d=document.hidden||!document.hasFocus();T&&d&&(T=setTimeout(o,3e3))};if(!P||!y){p();return}try{y.state==="suspended"&&y.resume();const d=y.createBufferSource();d.buffer=P,d.connect(y.destination),d.onended=()=>{p()},d.start(0)}catch(d){console.warn("[Notifier] Gagal memutar mp3 via buffer di loop:",d),p()}},1200))}function n(){T||(T=setTimeout(()=>{},0),o())}function l(){T&&(clearTimeout(T),T=null),document.title.startsWith("[🚨 KRITIS]")&&(document.title=document.title.replace("[🚨 KRITIS] ",""))}async function a(k,h){if("Notification"in window&&Notification.permission==="granted"){const p={body:h,icon:"/favicon.svg",requireInteraction:!0,actions:[{action:"open",title:"🚀 Buka Aplikasi JIT"}]};try{let d=!1;if("serviceWorker"in navigator){const x=await Promise.race([navigator.serviceWorker.ready,new Promise(E=>setTimeout(()=>E(null),800))]);x&&x.showNotification&&(await x.showNotification(k,p),d=!0)}if(!d){delete p.actions;const x=new Notification(k,p);x.onclick=()=>{window.focus(),x.close()}}}catch(d){console.warn("[Notifier] Gagal menampilkan notifikasi desktop:",d)}}}async function r(){if(!document.hidden&&document.hasFocus())return;const k=Date.now();if(k-S<B){T||n();return}try{if(!window.PMCStore)return;const h=window.dashboardSelectedDate||window.PMCStore.getLogicalDateStr(),p=await window.PMCStore.getPriorityAlerts(h);if(!p||!Array.isArray(p))return;const d=p.filter(x=>x.status==="KRITIS");if(d.length>0){S=k,document.title.startsWith("[🚨 KRITIS]")||(document.title="[🚨 KRITIS] "+document.title),n();let x=`Terdapat ${d.length} material berstatus KRITIS! Segera periksa JIT Dashboard.`;d.length===1&&(x=`Material ${d[0].material} berstatus KRITIS (Lokasi: ${d[0].blockLabel}). Segera proses!`),a("🚨 Peringatan Stok Kritis!",x)}else l()}catch(h){console.error("[Notifier] Error checking critical alerts:",h)}}return{init:I,playBeep:s,startContinuousBeep:n,stopContinuousBeep:l,showDesktopNotification:a,checkAndNotify:r}})();window.Notifier=Ne;const He=(()=>{const e=[{group:"Operasional PPIC",items:[{id:"schedule",icon:"",text:"Schedule Import",route:"#/schedule"},{id:"master-sku",icon:"📦",text:"Master SKU",route:"#/master/sku"},{id:"master-bom",icon:"🧾",text:"Master BOM",route:"#/master/bom"},{id:"master-supplier",icon:"🏢",text:"Master Supplier",route:"#/master/supplier"},{id:"manual-spb",icon:"📋",text:"SPB Manual",route:"#/transit/manual-spb"},{id:"summary",icon:"📊",text:"Shift Summary",route:"#/summary"}]},{group:"📝 Request Material & SPB",items:[{id:"materials",icon:"🏭",text:"Material Calc",route:"#/materials"},{id:"distribution",icon:"🚚",text:"SPB Harian",route:"#/distribution"},{id:"distribution-hourly",icon:"⏰",text:"Distribusi / Jam",route:"#/distribution/hourly"}]},{group:"Monitoring & Analitik",items:[{id:"dashboard",icon:"",text:"Pusat Kendali JIT",route:"#/dashboard"},{id:"transit-info",icon:"📊",text:"Info Distribusi",route:"#/transit/info"},{id:"transit-mutation",icon:"📝",text:"Mutasi Stok",route:"#/transit/mutation"},{id:"opname-recap",icon:"📈",text:"Hasil Rekap Opname",route:"#/opname-recap"},{id:"transit-relocation",icon:"🔄",text:"Relokasi Internal",route:"#/transit/relocation"},{id:"transit-anomaly",icon:"⚠️",text:"Laporan Anomali",route:"#/transit/anomaly"},{id:"audit-log",icon:"🔍",text:"Log Aktivitas",route:"#/audit"}]},{group:"📦 Operasional Transit",items:[{id:"stock",icon:"📋",text:"Cek Stok Awal",route:"#/stock"},{id:"transit-inbound",icon:"📥",text:"Penerimaan",route:"#/transit/inbound"},{id:"transit-verify-reject",icon:"♻️",text:"Verifikasi Rijek",route:"#/transit/verify-reject"},{id:"transit-outbound",icon:"📤",text:"Pengeluaran",route:"#/transit/outbound"},{id:"transit-stock-on-hand",icon:"📦",text:"Stock On Hand",route:"#/transit/stock-on-hand"},{id:"transit-opname",icon:"📋",text:"Opname Blok Transit",route:"#/transit/opname"},{id:"transit-master-receh",icon:"⚙️",text:"Master Receh",route:"#/transit/master-receh"},{id:"tv-inbound",icon:"🖥️",text:"TV Dashboard",route:"#/tv/inbound"}]},{group:"🏢 Operasional Gudang",items:[{id:"warehouse-stock",icon:"📦",text:"Stok Utama/WMS",route:"#/warehouse/stock"},{id:"warehouse-delivery",icon:"🚚",text:"Req. Pengiriman",route:"#/warehouse/delivery"},{id:"warehouse-outbound",icon:"📤",text:"Outbound Gudang",route:"#/warehouse/outbound"}]},{group:"⚙️ Operasional Produksi",items:[{id:"prod-inbound",icon:"📥",text:"Line Inbound",route:"#/produksi/inbound"},{id:"prod-outbound",icon:"📤",text:"Line Outbound",route:"#/produksi/outbound"},{id:"prod-reject",icon:"🗑️",text:"Reject Out",route:"#/produksi/reject"},{id:"prod-onhand",icon:"📦",text:"Line On Hand",route:"#/produksi/onhand"},{id:"prod-bpp",icon:"📝",text:"BPP (Hasil Produksi)",route:"#/produksi/bpp"},{id:"prod-mutation",icon:"📊",text:"Mutasi Stok Produksi",route:"#/produksi/mutation"},{id:"prod-opname",icon:"📋",text:"Opname Line",route:"#/produksi/opname"},{id:"prod-3in1",icon:"🔄",text:"3F2 Produksi",route:"#/external/onhand-3f2"},{id:"pack-3in1",icon:"🔄",text:"3P2 Packing",route:"#/external/onhand-3p2"}]},{group:"🛠️ Pengaturan & Master",items:[{id:"master-block",icon:"🗺️",text:"Master Blok",route:"#/master/block"},{id:"master-line-sku",icon:"",text:"Line per SKU",route:"#/master/line-sku"},{id:"master-kamus-opname",icon:"📖",text:"Kamus Opname",route:"#/master/kamus-opname"},{id:"print-barcode",icon:"🖨️",text:"Cetak Barcode",route:"#/print-barcode"}]}];let S=!1;function B(){const c=document.getElementById("sidebar"),s=c.querySelector(".sidebar-nav"),o=s?s.scrollTop:0;c.innerHTML="";const n=document.createElement("div");n.className="sidebar-logo",n.innerHTML=`
      <div class="sidebar-logo-icon">P</div>
      <div class="sidebar-logo-text">
        <span class="logo-title">PMC App</span>
        <span class="logo-subtitle">Material Calculator</span>
      </div>
    `,c.appendChild(n);const l=document.createElement("div");l.className="santos-brand",l.style.cssText="padding:0 var(--sp-4) var(--sp-4) var(--sp-4); text-align:center;",l.innerHTML=`
      <img src="santos-logo.png" alt="PT. Santos Jaya Abadi" style="width:100px;height:auto;margin:0 auto -20px auto;display:block;" />
      <div style="font-family:'Segoe UI', Arial, sans-serif;font-size:20px;color:#ffffff;font-size:12px;font-weight:1000;letter-spacing:0.0px;">PT. SANTOS JAYA ABADI</div>
    `,c.appendChild(l);const a=document.createElement("nav");a.className="sidebar-nav",e.forEach(h=>{const p=h.items.filter(x=>window.Auth&&window.Auth.isLoggedIn()?window.Auth.hasAccess(x.id):!0);if(p.length===0)return;const d=document.createElement("div");d.className="nav-section-label",d.style.marginTop="var(--sp-4)",d.style.borderTop="1px solid rgba(255, 255, 255, 0.05)",d.style.paddingTop="var(--sp-4)",d.textContent=h.group,a.appendChild(d),p.forEach(x=>{const E=document.createElement("a");E.className="nav-item",E.href=x.route,E.innerHTML=`
          <span class="nav-item-icon">${x.icon}</span>
          <span class="nav-item-text">${x.text}</span>
        `;const b=window.location.hash||"#/";(b===x.route||x.route==="#/"&&b==="#/")&&E.classList.add("active"),E.addEventListener("click",v=>{v.preventDefault(),window.location.hash=x.route.replace("#",""),P()}),a.appendChild(E)})}),c.appendChild(a),requestAnimationFrame(()=>{a.scrollTop=o});const r=document.createElement("div");if(r.className="sidebar-footer",r.style.cssText="display:flex; flex-direction:column; gap:4px;",window.Auth&&window.Auth.isLoggedIn()){const h=document.createElement("button");h.className="sidebar-collapse-btn",h.style.cssText="color:#ff6b6b; border-top: 1px solid rgba(255,255,255,0.05);",h.innerHTML='<span>🚪</span><span class="nav-item-text">Logout</span>',h.addEventListener("click",async()=>{window.confirm("Apakah Anda yakin ingin keluar?")&&(await window.Auth.logout(),window.location.hash="#/login")}),r.appendChild(h)}const k=document.createElement("button");k.className="sidebar-collapse-btn",k.innerHTML=`<span>${S?"▶":"◀"}</span><span class="nav-item-text">${S?"":"Kecilkan"}</span>`,k.addEventListener("click",T),r.appendChild(k),c.appendChild(r),S?c.classList.add("collapsed"):c.classList.remove("collapsed")}function T(){S=!S,B()}function P(){document.getElementById("sidebar").classList.remove("mobile-open");const s=document.querySelector(".sidebar-overlay");s&&s.classList.remove("visible")}function I(){document.getElementById("sidebar").classList.add("mobile-open");let s=document.querySelector(".sidebar-overlay");s||(s=document.createElement("div"),s.className="sidebar-overlay",document.getElementById("app").appendChild(s),s.addEventListener("click",P)),s.classList.add("visible"),s.style.display="block"}function y(){const c=document.getElementById("sidebar");if(!c)return B();const s=c.querySelectorAll(".nav-item");if(s.length===0)return B();const o=window.location.hash||"#/";s.forEach(n=>{n.getAttribute("href")===o?n.classList.add("active"):n.classList.remove("active")})}return{render:B,updateActiveState:y,openMobile:I,closeMobile:P}})();window.SidebarComponent=He;const De=(()=>{const e={"/dashboard":{title:"Pusat Kendali JIT",breadcrumb:"Pusat Kendali",icon:""},"/master/sku":{title:"Master SKU",breadcrumb:"Master Data / SKU",icon:""},"/master/bom":{title:"Master BOM",breadcrumb:"Master Data / BOM",icon:""},"/master/supplier":{title:"Master Supplier",breadcrumb:"Master Data / Supplier",icon:""},"/schedule":{title:"Smart Schedule Importer",breadcrumb:"Perhitungan / Schedule",icon:"📋"},"/summary":{title:"Shift-Production Summary",breadcrumb:"Perhitungan / Summary",icon:"📊"},"/materials":{title:"Material Requirement",breadcrumb:"Perhitungan / Material",icon:"🏭"}},S={admin:"#ef4444",ppic:"#8b5cf6",admin_transit:"#f59e0b",gudang:"#10b981",operator_line:"#3b82f6",supervisor:"#ec4899",viewer:"#6b7280"};function B(T,P=[]){const I=document.getElementById("topbar"),y=e[T]||e["/dashboard"];I.innerHTML="";const c=document.createElement("div");c.className="topbar-left";const s=document.createElement("button");s.className="topbar-hamburger",s.innerHTML="☰",s.addEventListener("click",()=>SidebarComponent.openMobile()),c.appendChild(s);const o=document.createElement("div");o.innerHTML=`
      <div class="topbar-breadcrumb">${y.icon} ${y.breadcrumb}</div>
      <div class="topbar-page-title">${y.title}</div>
    `,c.appendChild(o),I.appendChild(c);const n=document.createElement("div");n.className="topbar-right";const l=window.Auth?window.Auth.getCurrentUser():null,a=(l==null?void 0:l.name)||localStorage.getItem("pmc_current_user")||"Admin",r=(l==null?void 0:l.role)||localStorage.getItem("pmc_current_role")||"viewer",k=window.Auth?window.Auth.getRoleLabel(r):r,h=S[r]||"#6b7280";if("Notification"in window){const x=document.createElement("button");x.style.cssText="background:transparent; border:none; color:var(--text-secondary); cursor:pointer; font-size:1.2rem; margin-right:15px; position:relative; transition: transform 0.2s;";const E=()=>{Notification.permission==="granted"?(x.innerHTML="🔔",x.title="Notifikasi Aktif (Klik untuk test)",x.style.color="var(--accent)"):Notification.permission==="denied"?(x.innerHTML="🔕",x.title="Notifikasi Diblokir Browser"):(x.innerHTML='🔔<span style="position:absolute;top:0;right:0;width:8px;height:8px;background:var(--danger);border-radius:50%; animation: pulse-red 2s infinite;"></span>',x.title="Klik untuk Mengaktifkan Notifikasi Stok Kritis")};E(),x.addEventListener("click",()=>{x.style.transform="scale(0.9)",setTimeout(()=>x.style.transform="scale(1)",150),Notification.permission!=="granted"&&Notification.permission!=="denied"?Notification.requestPermission().then(()=>{E(),window.Notifier&&window.Notifier.init()}):Notification.permission==="granted"?window.Notifier&&(window.Notifier.playBeep(),window.Notifier.showDesktopNotification("✅ Test Berhasil","Notifikasi dan suara JIT berfungsi dengan baik!")):alert("Anda telah memblokir notifikasi sebelumnya. Silakan izinkan melalui pengaturan browser (icon gembok di kiri atas URL).")}),n.appendChild(x)}const p=document.createElement("div");p.className="topbar-account",p.innerHTML=`
      <div class="account-avatar"></div>
      <div class="account-details">
        <span class="account-name">${a}</span>
        <span class="account-role" style="
          background: ${h}22;
          color: ${h};
          padding: 1px 8px;
          border-radius: 10px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.5px;
          border: 1px solid ${h}44;
        ">${k}</span>
      </div>
    `,n.appendChild(p);const d=document.createElement("button");d.className="btn-logout",d.innerHTML="🚪 Logout",d.addEventListener("click",async()=>{window.confirm("Apakah Anda yakin ingin keluar sekarang?")&&(window.Auth&&await window.Auth.logout(),localStorage.removeItem("pmc_current_user"),localStorage.removeItem("pmc_current_role"),localStorage.removeItem("pmc_current_email"),window.location.hash="#/login")}),n.appendChild(d),P.length>0&&P.forEach(x=>n.appendChild(x)),I.appendChild(n)}return{render:B}})();window.TopbarComponent=De;const Fe=(()=>{function e({icon:B,label:T,value:P,colorType:I="accent",noAnim:y=!1}){const c=document.createElement("div");c.className=`stat-card ${y?"":"animate-slide-up"}`;const s=`var(--${I}-glow, rgba(0, 210, 255, 0.2))`;if(c.style.setProperty("--accent-gradient",`linear-gradient(135deg, var(--${I}), var(--${I}-light, var(--${I})))`),c.innerHTML=`
      <div class="stat-card-icon" style="background:var(--${I}-bg); color:var(--${I}); box-shadow:0 0 15px ${s};">
        ${B}
      </div>
      <div class="stat-card-body">
        <div class="stat-card-label">${T}</div>
        <div class="stat-card-value">${P}</div>
      </div>
    `,!y){const o=typeof P=="string"?parseFloat(P.replace(/,/g,"")):P;if(!isNaN(o)&&isFinite(o)){const n=c.querySelector(".stat-card-value");S(n,o)}}return c}function S(B,T){const I=performance.now();function y(c){const s=c-I,o=Math.min(s/1500,1),n=o===1?1:1-Math.pow(2,-10*o),l=Math.floor(n*T);B.textContent=PMCStore.formatNumber?PMCStore.formatNumber(l):l.toLocaleString(),o<1&&requestAnimationFrame(y)}requestAnimationFrame(y)}return{create:e}})();window.StatCardComponent=Fe;const Oe=(()=>{function e({columns:S,data:B,actions:T,footer:P,editable:I,onCellEdit:y}){const c=document.createElement("div");c.className="table-container";const s=document.createElement("table");s.className="data-table";const o=document.createElement("thead"),n=document.createElement("tr");if(S.forEach(a=>{const r=document.createElement("th");a.labelHtml?r.innerHTML=a.labelHtml:r.textContent=a.label,a.width&&(r.style.width=a.width),a.align&&(r.style.textAlign=a.align),n.appendChild(r)}),T){const a=document.createElement("th");a.textContent="AKSI",a.style.width="100px",a.style.textAlign="center",n.appendChild(a)}o.appendChild(n),s.appendChild(o);const l=document.createElement("tbody");if(B.length===0){const a=document.createElement("tr"),r=document.createElement("td");r.colSpan=S.length+(T?1:0),r.innerHTML=`
        <div style="display:flex; flex-direction:column; align-items:center; gap:var(--sp-2); color:var(--text-muted); padding:var(--sp-10);">
          <div style="font-size:2rem; filter:drop-shadow(0 0 10px rgba(255,255,255,0.1));"></div>
          <div style="font-size:var(--fs-xs); font-weight:700; letter-spacing:0.05em;">BELUM ADA DATA TERSEDIA</div>
        </div>
      `,a.appendChild(r),l.appendChild(a)}else B.forEach((a,r)=>{const k=document.createElement("tr");if(S.forEach(h=>{const p=document.createElement("td");if(h.align&&(p.style.textAlign=h.align),I&&h.editable){const d=document.createElement("input");d.className="form-input",d.style.padding="4px 8px",d.style.fontSize="var(--fs-sm)",d.type=h.type||"text",d.value=a[h.key]??"",d.addEventListener("change",()=>{const x=h.type==="number"?parseFloat(d.value)||0:d.value;y&&y(r,h.key,x)}),p.appendChild(d)}else h.render?p.innerHTML=h.render(a[h.key],a,r):p.textContent=a[h.key]??"";k.appendChild(p)}),T){const h=document.createElement("td");h.style.textAlign="center";const p=document.createElement("div");p.className="table-actions",p.style.justifyContent="center",T.forEach(d=>{const x=document.createElement("button");x.className="btn-icon sm btn-ghost",x.innerHTML=d.icon,x.title=d.label,x.addEventListener("click",()=>d.onClick(a,r)),p.appendChild(x)}),h.appendChild(p),k.appendChild(h)}l.appendChild(k)});return s.appendChild(l),c.appendChild(s),c}return{create:e}})();window.DataTableComponent=Oe;const Re=(()=>{let e=null;function S({title:T,body:P,onSave:I,saveText:y="Simpan",width:c}){B();const s=document.createElement("div");s.className="modal-backdrop",s.addEventListener("click",r=>{r.target===s&&B()});const o=document.createElement("div");o.className="modal",c&&(o.style.maxWidth=c);const n=document.createElement("div");n.className="modal-header",n.innerHTML=`<h3 class="modal-title">${T}</h3>`;const l=document.createElement("button");l.className="modal-close",l.innerHTML="✕",l.addEventListener("click",B),n.appendChild(l),o.appendChild(n);const a=document.createElement("div");if(a.className="modal-body",typeof P=="string"?a.innerHTML=P:a.appendChild(P),o.appendChild(a),I){const r=document.createElement("div");r.className="modal-footer";const k=document.createElement("button");k.className="btn btn-secondary",k.textContent="Batal",k.addEventListener("click",B);const h=document.createElement("button");h.className="btn btn-primary",h.textContent=y,h.addEventListener("click",()=>{I()}),r.appendChild(k),r.appendChild(h),o.appendChild(r)}s.appendChild(o),document.getElementById("modal-root").appendChild(s),setTimeout(()=>{const r=o.querySelector("input, select, textarea");r&&r.focus()},100),e=r=>{r.key==="Escape"&&B()},document.addEventListener("keydown",e)}function B(){e&&(document.removeEventListener("keydown",e),e=null);const T=document.getElementById("modal-root");T.innerHTML=""}return{open:S,close:B}})();window.ModalComponent=Re;const je=(()=>{function e({onFile:B,accept:T=".xlsx,.xls"}){const P=document.createElement("div");P.className="drop-zone",P.innerHTML=`
      <div class="drop-zone-icon"></div>
      <div class="drop-zone-text">Drag & drop file Excel di sini<br>atau <strong>Browse File</strong></div>
      <div class="drop-zone-hint">Format: .xlsx, .xls</div>
    `;const I=document.createElement("input");return I.type="file",I.accept=T,I.style.display="none",P.appendChild(I),P.addEventListener("click",()=>I.click()),P.addEventListener("dragover",y=>{y.preventDefault(),P.classList.add("dragover")}),P.addEventListener("dragleave",()=>P.classList.remove("dragover")),P.addEventListener("drop",y=>{y.preventDefault(),P.classList.remove("dragover");const c=y.dataTransfer.files[0];c&&S(c,B,P)}),I.addEventListener("change",()=>{const y=I.files[0];y&&S(y,B,P)}),P}function S(B,T,P){P.innerHTML=`
      <div class="drop-zone-icon"></div>
      <div class="drop-zone-text">Memproses <strong>${B.name}</strong>...</div>
    `;const I=new FileReader;I.onload=y=>{try{const c=XLSX.read(y.target.result,{type:"array"}),s=c.Sheets[c.SheetNames[0]],o=XLSX.utils.sheet_to_json(s);P.innerHTML=`
          <div class="drop-zone-icon"></div>
          <div class="drop-zone-text">File <strong>${B.name}</strong> berhasil dimuat</div>
          <div class="drop-zone-hint">${o.length} baris data ditemukan</div>
        `,P.style.borderColor="var(--success)",T&&T(o,B.name)}catch(c){P.innerHTML=`
          <div class="drop-zone-icon"></div>
          <div class="drop-zone-text">Gagal membaca file</div>
          <div class="drop-zone-hint">${c.message}</div>
        `,P.style.borderColor="var(--danger)"}},I.readAsArrayBuffer(B)}return{create:e}})();window.DragDropComponent=je;const ze=(()=>{function e({totalItems:B,perPage:T=10,currentPage:P=1,onChange:I}){const y=Math.ceil(B/T);if(y<=1)return document.createElement("div");const c=document.createElement("div");c.className="pagination";const s=document.createElement("button");s.className="pagination-btn",s.textContent="‹",s.disabled=P===1,s.addEventListener("click",()=>I(P-1)),c.appendChild(s);const o=5;let n=Math.max(1,P-Math.floor(o/2)),l=Math.min(y,n+o-1);if(l-n<o-1&&(n=Math.max(1,l-o+1)),n>1&&(c.appendChild(S(1,P,I)),n>2)){const r=document.createElement("span");r.textContent="...",r.style.color="var(--text-muted)",r.style.padding="0 4px",c.appendChild(r)}for(let r=n;r<=l;r++)c.appendChild(S(r,P,I));if(l<y){if(l<y-1){const r=document.createElement("span");r.textContent="...",r.style.color="var(--text-muted)",r.style.padding="0 4px",c.appendChild(r)}c.appendChild(S(y,P,I))}const a=document.createElement("button");return a.className="pagination-btn",a.textContent="›",a.disabled=P===y,a.addEventListener("click",()=>I(P+1)),c.appendChild(a),c}function S(B,T,P){const I=document.createElement("button");return I.className=`pagination-btn ${B===T?"active":""}`,I.textContent=B,I.addEventListener("click",()=>P(B)),I}return{create:e}})();window.PaginationComponent=ze;const _e=(()=>{function e(B,T="success",P=3e3){let I=document.querySelector(".toast-container");I||(I=document.createElement("div"),I.className="toast-container",document.getElementById("toast-root").appendChild(I));const y={success:"✅",error:"❌",warning:"⚠️",info:"ℹ️"},c=document.createElement("div");c.className="toast",c.style.borderLeft=`3px solid var(--${T==="error"?"danger":T})`,c.innerHTML=`
      <span>${y[T]||""}</span>
      <span class="toast-message">${B}</span>
    `;const s=document.createElement("button");s.className="toast-close",s.innerHTML="✕",s.addEventListener("click",()=>S(c)),c.appendChild(s),I.appendChild(c),setTimeout(()=>S(c),P)}function S(B){B.classList.add("toast-exit"),setTimeout(()=>B.remove(),200)}return{show:e}})();window.ToastComponent=_e;const qe=(()=>{const e={};function S(P,I){const y=document.createElement("div");if(y.className="glass-card",y.style.flex="1",y.style.minWidth="300px",y.style.padding="var(--sp-5)",y.style.borderRadius="var(--radius-lg)",I.title){const o=document.createElement("div");o.style.marginBottom="var(--sp-4)",o.innerHTML=`<h3 style="font-size:var(--fs-base); font-weight:600; color:var(--text-primary);">${I.title}</h3>`,y.appendChild(o)}const c=document.createElement("div");c.style.position="relative",c.style.height=I.height||"260px";const s=document.createElement("canvas");return s.id=P,c.appendChild(s),y.appendChild(c),window.Chart&&(Chart.defaults.color="#f8fafc",Chart.defaults.borderColor="rgba(255, 255, 255, 0.1)",Chart.defaults.font.family="'Inter', system-ui, sans-serif"),setTimeout(()=>{e[P]&&e[P].destroy(),e[P]=new Chart(s,I.chartConfig)},50),y}function B(P){e[P]&&(e[P].destroy(),delete e[P])}function T(){Object.keys(e).forEach(B)}return{create:S,destroy:B,destroyAll:T}})();window.ChartWrapper=qe;const Ue=(()=>{function e(){const T=document.createElement("div");return T.className="glass-card animate-fade",T.style.padding="var(--sp-5)",T.style.display="flex",T.style.alignItems="center",T.style.gap="var(--sp-4)",T.style.borderRadius="var(--radius-lg)",T.innerHTML=`
      <div class="skeleton-bone" style="width:54px; height:54px; border-radius:var(--radius-md);"></div>
      <div style="flex-grow:1; display:flex; flex-direction:column; gap:8px;">
        <div class="skeleton-bone" style="width:40%; height:10px;"></div>
        <div class="skeleton-bone" style="width:60%; height:20px;"></div>
      </div>
    `,T}function S(){const T=document.createElement("div");return T.className="glass-card animate-fade",T.style.padding="var(--sp-5)",T.style.height="300px",T.style.borderRadius="var(--radius-lg)",T.style.display="flex",T.style.flexDirection="column",T.style.gap="15px",T.innerHTML=`
      <div class="skeleton-bone" style="width:30%; height:15px; margin-bottom:10px;"></div>
      <div style="flex-grow:1; display:flex; align-items:flex-end; gap:10px;">
        <div class="skeleton-bone" style="width:10%; height:40%;"></div>
        <div class="skeleton-bone" style="width:10%; height:70%;"></div>
        <div class="skeleton-bone" style="width:10%; height:50%;"></div>
        <div class="skeleton-bone" style="width:10%; height:90%;"></div>
        <div class="skeleton-bone" style="width:10%; height:60%;"></div>
        <div class="skeleton-bone" style="width:10%; height:80%;"></div>
        <div class="skeleton-bone" style="width:10%; height:30%;"></div>
      </div>
    `,T}function B(T=5){const P=document.createElement("div");P.className="glass-card animate-fade",P.style.padding="var(--sp-5)",P.style.borderRadius="var(--radius-lg)";let I="";for(let y=0;y<T;y++)I+=`
          <div style="display:flex; gap:15px; padding:12px 0; border-bottom:1px solid var(--border);">
            <div class="skeleton-bone" style="width:20%; height:12px;"></div>
            <div class="skeleton-bone" style="width:40%; height:12px;"></div>
            <div class="skeleton-bone" style="width:15%; height:12px;"></div>
            <div class="skeleton-bone" style="width:25%; height:12px;"></div>
          </div>
        `;return P.innerHTML=`
      <div class="skeleton-bone" style="width:20%; height:15px; margin-bottom:20px;"></div>
      ${I}
    `,P}return{createCard:e,createChart:S,createTable:B}})();window.SkeletonComponent=Ue;const Ke=(()=>{let e=null,S=!1,B=null,T=null;function P(s,o={}){if(S)return;if(typeof Html5Qrcode>"u"){alert("Library scanner belum dimuat. Pastikan koneksi internet aktif.");return}if(B=document.createElement("div"),B.id="camera-scanner-modal",B.innerHTML=`
      <div class="cam-scanner-overlay">
        <div class="cam-scanner-container">
          <div class="cam-scanner-header">
            <h3>📷 Scan Barcode</h3>
            <button class="cam-scanner-close" id="cam-close-btn">✕</button>
          </div>
          <div class="cam-scanner-hint">
            Arahkan kamera ke barcode batang / QR Code
          </div>
          <div id="cam-scanner-reader"></div>
          <div class="cam-scanner-status" id="cam-scanner-status">
            Memulai kamera...
          </div>
          <div class="cam-scanner-actions" style="display: flex; flex-direction: column; gap: 8px;">
            <div id="cam-select-container" style="display: none; width: 100%; text-align: left; padding: 0 4px;">
              <label for="cam-select-dropdown" style="display: block; font-size: 0.75rem; color: #94a3b8; margin-bottom: 4px;">Pilih Lensa Kamera:</label>
              <select id="cam-select-dropdown" style="width: 100%; height: 38px; font-size: 0.85rem; padding: 4px 8px; border-radius: 8px; background: #1e293b; border: 1px solid rgba(0, 210, 255, 0.25); color: #fff; outline: none;"></select>
            </div>
            <div style="display: flex; gap: 8px; width: 100%;">
              <button class="btn btn-secondary" id="cam-switch-btn" style="display:none; flex: 1;">
                Ganti
              </button>
              <button class="btn btn-danger" id="cam-stop-btn" style="flex: 1;">
                Tutup
              </button>
            </div>
          </div>
        </div>
      </div>
    `,!document.getElementById("cam-scanner-styles")){const v=document.createElement("style");v.id="cam-scanner-styles",v.textContent=`
        .cam-scanner-overlay {
          position: fixed;
          inset: 0;
          z-index: 10000;
          background: rgba(0, 0, 0, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.2s ease-out;
          padding: 16px;
        }
        .cam-scanner-container {
          background: var(--bg-primary, #0a0e17);
          border: 1px solid var(--glass-border, rgba(0,210,255,0.15));
          border-radius: 16px;
          width: 100%;
          max-width: 500px;
          overflow: hidden;
          box-shadow: 0 25px 50px rgba(0,0,0,0.5), 0 0 40px rgba(0,210,255,0.1);
        }
        .cam-scanner-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .cam-scanner-header h3 {
          margin: 0;
          font-size: 1.1rem;
          color: #f8fafc;
        }
        .cam-scanner-close {
          width: 32px;
          height: 32px;
          border: none;
          border-radius: 8px;
          background: rgba(255,255,255,0.05);
          color: #94a3b8;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.15s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cam-scanner-close:hover {
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
        }
        .cam-scanner-hint {
          padding: 8px 20px;
          font-size: 0.85rem;
          color: #94a3b8;
          text-align: center;
          background: rgba(0,210,255,0.05);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        #cam-scanner-reader {
          width: 100%;
          min-height: 280px;
          background: #000;
        }
        #cam-scanner-reader video {
          border-radius: 0 !important;
        }
        /* Override html5-qrcode internal styles */
        #cam-scanner-reader img[alt="Info icon"] { display: none !important; }
        #cam-scanner-reader > div:last-child { display: none !important; }
        .cam-scanner-status {
          padding: 12px 20px;
          font-size: 0.85rem;
          color: #64748b;
          text-align: center;
          border-top: 1px solid rgba(255,255,255,0.05);
        }
        .cam-scanner-status.success {
          color: #00e0a3;
          font-weight: 700;
          background: rgba(0, 224, 163, 0.08);
          animation: pulse-success 0.5s;
        }
        @keyframes pulse-success {
          0% { transform: scale(1); }
          50% { transform: scale(1.02); }
          100% { transform: scale(1); }
        }
        .cam-scanner-actions {
          display: flex;
          gap: 8px;
          padding: 12px 20px;
          border-top: 1px solid rgba(255,255,255,0.05);
        }
        .cam-scanner-actions button {
          flex: 1;
          padding: 10px;
          font-size: 0.9rem;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.15s;
        }

        /* Mobile optimization */
        @media (max-width: 767px) {
          .cam-scanner-overlay {
            padding: 0;
            align-items: stretch;
          }
          .cam-scanner-container {
            max-width: 100%;
            border-radius: 0;
            height: 100vh;
            display: flex;
            flex-direction: column;
          }
          #cam-scanner-reader {
            flex: 1;
            min-height: unset;
          }
        }
      `,document.head.appendChild(v)}document.body.appendChild(B),document.getElementById("cam-scanner-reader");const n=document.getElementById("cam-scanner-status");e=new Html5Qrcode("cam-scanner-reader"),S=!0;const l={fps:5,qrbox:{width:280,height:120},formatsToSupport:[Html5QrcodeSupportedFormats.CODE_128,Html5QrcodeSupportedFormats.CODE_39,Html5QrcodeSupportedFormats.QR_CODE,Html5QrcodeSupportedFormats.EAN_13]};let a="",r=0;const k=v=>{const m=Date.now();v===a&&m-r<2e3||(a=v,r=m,navigator.vibrate&&navigator.vibrate(200),n.className="cam-scanner-status success",n.textContent=`✅ Terdeteksi: ${v}`,y(),typeof s=="function"&&s(v),setTimeout(()=>{I()},800))},h=v=>e.start(v,l,k,()=>{});let p=[],d=0;const x=()=>{const v=document.getElementById("cam-select-dropdown"),m=document.getElementById("cam-select-container");!v||!m||p.length===0||(v.innerHTML="",p.forEach((f,i)=>{const t=document.createElement("option");t.value=i,t.textContent=f.label||`Kamera ${i+1}`,v.appendChild(t)}),v.value=d,m.style.display="block")},E=v=>{if(p.length===0){n.textContent="❌ Kamera tidak ditemukan.";return}d=v;const m=p[v];n.textContent=`Memulai: ${m.label||"Kamera "+(v+1)}...`;const f=document.getElementById("cam-select-dropdown");f&&(f.value=v),h(m.id).then(()=>{n.textContent=`🔍 [${m.label||"Kamera "+(v+1)}] Arahkan ke barcode...`,p.length>1&&(document.getElementById("cam-switch-btn").style.display="block")}).catch(i=>{console.error(`Failed to start camera index ${v}:`,i);const t=v+1;t<p.length?(console.log(`Trying fallback camera index ${t}...`),E(t)):(n.textContent=`❌ Gagal akses semua kamera: ${i.message||i}`,n.style.color="#ef4444")})};Html5Qrcode.getCameras().then(v=>{if(p=v,p&&p.length>0){let m=0;for(let f=0;f<p.length;f++){const i=(p[f].label||"").toLowerCase();if(i.includes("back")||i.includes("rear")||i.includes("belakang")||i.includes("main")||i.includes("facing 0")||i.includes("camera 0")){m=f;break}}d=m,x(),E(m)}else h({facingMode:"environment"}).then(()=>{n.textContent="🔍 Arahkan barcode ke area kotak hijau..."}).catch(m=>{n.textContent=`❌ Gagal akses kamera: ${m.message||m}`,n.style.color="#ef4444"})}).catch(v=>{h({facingMode:"environment"}).then(()=>{n.textContent="🔍 Arahkan barcode ke area kotak hijau..."}).catch(m=>{n.textContent=`❌ Gagal akses kamera: ${m.message||m}`,n.style.color="#ef4444"})}),document.getElementById("cam-close-btn").addEventListener("click",I),document.getElementById("cam-stop-btn").addEventListener("click",I),document.getElementById("cam-switch-btn").addEventListener("click",async()=>{if(!(p.length<=1))try{n.textContent="Menghentikan kamera...",await e.stop();const v=(d+1)%p.length;E(v)}catch(v){console.warn("Switch camera failed:",v);const m=(d+1)%p.length;E(m)}});const b=document.getElementById("cam-select-dropdown");b&&b.addEventListener("change",async v=>{const m=parseInt(v.target.value,10);if(m!==d)try{n.textContent="Mengganti lensa kamera...",await e.stop(),E(m)}catch(f){console.warn("Switch dropdown camera failed:",f),E(m)}}),B.querySelector(".cam-scanner-overlay").addEventListener("click",v=>{v.target.classList.contains("cam-scanner-overlay")&&I()}),T=v=>{v.key==="Escape"&&I()},document.addEventListener("keydown",T),window.addEventListener("hashchange",I,{once:!0})}function I(){S&&(S=!1,T&&(document.removeEventListener("keydown",T),T=null),window.removeEventListener("hashchange",I),e?e.stop().then(()=>{e.clear(),e=null,B&&(B.remove(),B=null)}).catch(()=>{e=null,B&&(B.remove(),B=null)}):B&&(B.remove(),B=null))}function y(){try{const s=new(window.AudioContext||window.webkitAudioContext),o=s.createOscillator(),n=s.createGain();o.connect(n),n.connect(s.destination),o.frequency.value=1200,o.type="sine",n.gain.value=.3,o.start(),o.stop(s.currentTime+.15)}catch{}}function c(s){const o=document.createElement("button");return o.type="button",o.className="btn btn-accent cam-trigger-btn",o.innerHTML="📷",o.title="Scan via Kamera HP",o.style.cssText=`
      padding: 8px 14px;
      font-size: 1.2rem;
      border-radius: var(--radius-md, 8px);
      border: 1px solid rgba(0, 210, 255, 0.3);
      background: rgba(0, 210, 255, 0.1);
      color: #00d2ff;
      cursor: pointer;
      transition: all 0.15s;
      flex-shrink: 0;
      min-height: 44px;
      min-width: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
    `,o.addEventListener("mouseenter",()=>{o.style.background="rgba(0, 210, 255, 0.2)",o.style.borderColor="rgba(0, 210, 255, 0.5)",o.style.transform="translateY(-1px)"}),o.addEventListener("mouseleave",()=>{o.style.background="rgba(0, 210, 255, 0.1)",o.style.borderColor="rgba(0, 210, 255, 0.3)",o.style.transform="translateY(0)"}),o.addEventListener("click",()=>{P(n=>{s.value=n,s.dispatchEvent(new Event("input",{bubbles:!0})),s.focus()})}),o}return{open:P,close:I,createScanButton:c}})();window.CameraScanner=Ke;const We=(()=>{let e=null,S="LIVE",B=!1;async function T(s=!1){const o=window.location.hash;if(!o.startsWith("#/dashboard")&&o!==""&&o!=="#/")return;const n=o.includes("view=delivery");if(window._dashboardSocketListener&&PMCStore.off("data_sync_required",window._dashboardSocketListener),window._dashboardSocketListener=()=>{T(!0)},PMCStore.on("data_sync_required",window._dashboardSocketListener),B)return;B=!0,window._dashboardClockTimer&&clearInterval(window._dashboardClockTimer);const l=document.getElementById("page-content");s||(ChartWrapper.destroyAll(),l.innerHTML=`
        <div style="padding:var(--sp-6);">
          <div class="alert alert-info">Memuat data dashboard...</div>
        </div>
      `);try{const a=S==="LIVE"&&(!e||e===PMCStore.getLogicalDateStr())?fetch(`${PMCStore.API_BASE}/anomaly/unscanned-transit?hours=3`).then(re=>re.json()).catch(()=>null):Promise.resolve(null),r=new Promise((re,le)=>setTimeout(()=>le(new Error("Koneksi ke server terlalu lama (Timeout 20 detik)")),2e4)),k=(async()=>({...await PMCStore.loadDashboardInitFromAPI(s),anomalyJson:null}))(),h=await Promise.race([k,r]),{stats:p,daily:d,recent:x}=h,E=await a,b=PMCStore.transitInfoCache,v=p&&p.dates&&p.dates.length>0?p.dates:PMCStore.getUniqueDates(),m=PMCStore.getLogicalDateStr();e||(e=v.includes(m)?m:v[0]||m);let f=[],i=[];l.innerHTML="";const t=document.createElement("div");t.className="animate-fade",t.style.padding="var(--sp-6)";const w=document.createElement("div");w.style.cssText="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--sp-6); gap: var(--sp-4); flex-wrap: wrap;";const C=document.createElement("div");C.innerHTML=`
          <h1 style="font-size:var(--fs-xl); font-weight:700; color:var(--text-primary); display:flex; align-items:center;">
            <span class="live-pulse"></span>Pusat Kendali JIT
          </h1>
          <p style="color:var(--text-secondary); font-size:var(--fs-sm);">Sistem pemantauan operasional PMC secara real-time.</p>
      `,w.appendChild(C);const g=document.createElement("div");g.style.cssText="display:flex; gap:var(--sp-3); align-items:center;";const L=document.createElement("div");L.style.cssText="display:flex; flex-direction:column; gap:4px;",L.innerHTML='<label style="font-size:0.75rem; color:var(--text-secondary); font-weight:600;">Lihat Data Tanggal:</label>';const H=document.createElement("select");H.className="filter-select",H.style.minWidth="130px",v.forEach(re=>{H.innerHTML+=`<option value="${re}" ${re===e?"selected":""}>${PMCStore.formatDate(re)}</option>`}),H.addEventListener("change",re=>{e=re.target.value,e!==m&&S==="LIVE"?S="SH1":e===m&&S!=="LIVE"&&(S="LIVE"),T()}),L.appendChild(H);const A=document.createElement("div");A.style.cssText="display:flex; flex-direction:column; gap:4px;",A.innerHTML='<label style="font-size:0.75rem; color:var(--text-secondary); font-weight:600;">Shift:</label>';const M=document.createElement("select");M.className="filter-select",M.style.minWidth="120px",M.innerHTML=`
        <option value="LIVE" ${S==="LIVE"?"selected":""}>Real-time</option>
        <option value="SH1" ${S==="SH1"?"selected":""}>Shift 1</option>
        <option value="SH2" ${S==="SH2"?"selected":""}>Shift 2</option>
        <option value="SH3" ${S==="SH3"?"selected":""}>Shift 3</option>
      `,M.addEventListener("change",re=>{S=re.target.value,T()}),A.appendChild(M);const O=document.createElement("button");O.className="btn btn-primary",O.textContent="Jadwal Produksi",O.onclick=()=>location.hash="#/schedule",g.appendChild(L),g.appendChild(A),g.appendChild(O),w.appendChild(g),n||t.appendChild(w);const j=f.filter(re=>re.status==="danger").length,R=await PMCStore.getMaterialRequirements(e),J=R&&R.grouped?R.grouped.length:0,W=d.find(re=>re.date===e);let G=W?W.total:0;S!=="LIVE"&&W&&(G=W[S.toLowerCase()]||0);const K=b||PMCStore.getTransitInfo()||{blocks:[]};let Q=0,ee=0;(K.blocks||[]).forEach(re=>{re.rows.forEach(le=>{le.material&&le.material.trim()!==""&&(Q+=le.maxPallets||0,ee+=le.qty||0)})});const U=Q>0?Math.round(ee/Q*100):0,X=U>85?"danger":U>70?"warning":"success";let _=0;if(E&&E.success&&E.data&&(_=E.data.filter(re=>re.status==="Lupa Scan").length),_>0&&!n){const re=document.createElement("div");if(re.style.cssText="background: rgba(239, 68, 68, 0.1); border: 1px solid var(--danger-color); padding: var(--sp-3) var(--sp-4); border-radius: var(--radius-md); margin-bottom: var(--sp-5); display: flex; justify-content: space-between; align-items: center; cursor: pointer; animation: pulse-red 2s infinite;",re.innerHTML=`
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:1.5rem;"></span>
            <div>
              <div style="color:var(--danger-color); font-weight:700; font-size:1.1rem;">${_} Potensi Lupa Scan Transit</div>
              <div style="color:var(--text-secondary); font-size:0.85rem;">Terdeteksi material tertahan di Transit padahal mesin Line sedang produksi.</div>
            </div>
          </div>
          <button class="btn btn-primary" style="background:var(--danger-color); border:none; padding:8px 16px;">Lihat Detail</button>
        `,re.onclick=()=>{window.location.hash="#/transit/anomaly"},!document.getElementById("pulse-red-style")){const le=document.createElement("style");le.id="pulse-red-style",le.innerHTML="@keyframes pulse-red { 0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); } 70% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); } 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); } }",document.head.appendChild(le)}t.appendChild(re)}const Z=document.createElement("div");Z.className="grid-4 section";let te="Target Produksi (Harian)";S!=="LIVE"&&(te=`Target Produksi (${S})`),Z.appendChild(StatCardComponent.create({icon:"🎯",label:te,value:G,colorType:"accent"})),Z.appendChild(StatCardComponent.create({icon:"📦",label:"Varian Material Aktif",value:`${J} Jenis`,colorType:"info"}));const u=StatCardComponent.create({icon:"",label:"Radar Kritis Material",value:"Menghitung...",colorType:"warning"});u.id="radar-defisit-card",Z.appendChild(u),Z.appendChild(StatCardComponent.create({icon:"🏢",label:"Kapasitas Transit",value:`​${U}%`,colorType:X})),Z.querySelectorAll(".stat-card").forEach(re=>re.classList.add("glass-card")),n||t.appendChild(Z);const D=document.createElement("div");D.className="dashboard-charts section";const N=ChartWrapper.create("trendChart",{title:"Tren Produksi Harian",chartConfig:{type:"line",data:{labels:d.map(re=>PMCStore.formatDate(re.date)),datasets:[{label:"Total Box",data:d.map(re=>re.total),borderColor:"#6c5ce7",backgroundColor:"rgba(108, 92, 231, 0.1)",fill:!0,tension:.3}]},options:{color:"#f8fafc",scales:{x:{ticks:{color:"#f8fafc"},grid:{color:"rgba(255,255,255,0.1)"}},y:{ticks:{color:"#f8fafc"},grid:{color:"rgba(255,255,255,0.1)"}}},plugins:{legend:{labels:{color:"#f8fafc"}}}}}});D.appendChild(N);const F=d.find(re=>re.date===e)||{sh1:0,sh2:0,sh3:0,total:0},z=F.sh1||0,q=F.sh2||0,Y=F.sh3||0,V=F.total||z+q+Y,ae=ChartWrapper.create("shiftChart",{title:"Produksi per Shift",chartConfig:{type:"bar",data:{labels:["Shift 1","Shift 2","Shift 3"],datasets:[{label:"Produksi Box",data:[z,q,Y],backgroundColor:["#6c5ce7","#00b894","#0984e3"],borderRadius:6}]},options:{color:"#f8fafc",layout:{padding:{top:30}},scales:{x:{ticks:{color:"#f8fafc"},grid:{color:"rgba(255,255,255,0.1)"}},y:{beginAtZero:!0,ticks:{color:"#f8fafc"},grid:{color:"rgba(255,255,255,0.1)"}}},plugins:{legend:{display:!1},tooltip:{callbacks:{label:function(re){const le=re.raw,ge=V>0?(le/V*100).toFixed(1)+"%":"0%";return` ${le} Box (${ge})`}}}}},plugins:[{id:"topLabels",afterDatasetsDraw(re){const{ctx:le,data:ge}=re;le.save(),le.fillStyle="#f8fafc",le.font="bold 12px Inter, sans-serif",le.textAlign="center",le.textBaseline="bottom",re.getDatasetMeta(0).data.forEach((he,xe)=>{const ke=ge.datasets[0].data[xe];if(ke>0){const be=V>0?(ke/V*100).toFixed(1)+"%":"0%";le.fillText(be,he.x,he.y-8)}}),le.restore()}}]}});D.appendChild(ae),n||t.appendChild(D);const ne=document.createElement("div");ne.className="section",await I(ne);const oe=window.self!==window.top;(n||!oe)&&t.appendChild(ne);const se=document.createElement("div");se.className="glass-card section",se.style.padding="var(--sp-5)";const de=document.createElement("h3");de.style.cssText="margin-bottom:var(--sp-6); font-size:var(--fs-md); font-weight:700; color:var(--text-primary); text-align:center;",de.innerHTML="Persentase Pengiriman Harian per Shift",se.appendChild(de);const ie=document.createElement("div");ie.style.cssText="display:flex; justify-content:space-around; align-items:center; flex-wrap:wrap; gap:var(--sp-5);",[{key:"SH1",label:"Shift 1",color:"#6c5ce7",glow:"rgba(108, 92, 231, 0.7)"},{key:"SH2",label:"Shift 2",color:"#00e0a3",glow:"rgba(0, 224, 163, 0.7)"},{key:"SH3",label:"Shift 3",color:"#00d2ff",glow:"rgba(0, 210, 255, 0.7)"}].forEach(re=>{ie.innerHTML+=`
          <div class="radial-ring-container" id="ring-${re.key}">
            <div class="radial-ring" style="background:conic-gradient(var(--bg-card) 100%, transparent 0); --ring-glow:transparent;">
              <span class="radial-ring-value">...</span>
            </div>
            <span class="radial-ring-label" style="color:${re.color};">${re.label}</span>
          </div>
        `}),se.appendChild(ie),oe||t.appendChild(se);const ce=document.createElement("div");ce.className="glass-card section",ce.style.padding="var(--sp-5)",ce.innerHTML=`
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--sp-5);">
          <div>
            <h3 style="font-size:var(--fs-md); font-weight:700; color:var(--text-primary); display:flex; align-items:center; gap:8px;">
              <span style="font-size:1.2rem;"></span> Status Prioritas Request ke Gudang
            </h3>
            <p style="font-size:var(--fs-xs); color:var(--text-secondary); margin-top:2px;">Monitor stok aktual vs buffer pengiriman per jam</p>
          </div>
        </div>
        <div id="priority-grid-container" class="priority-grid">
          <div class="priority-card priority-card--safe">
            <div style="font-size:1.8rem; margin-bottom:var(--sp-2);"></div>
            <div style="font-weight:700; font-size:var(--fs-base); color:#00e0a3;">Semua Level Material Aman</div>
            <div style="font-size:var(--fs-xs); color:var(--text-secondary); margin-top:4px;">Stok transit mencukupi kebutuhan buffer pengiriman</div>
          </div>
        </div>
      `,oe||t.appendChild(ce);const me=document.createElement("div");me.className="glass-card section",me.style.padding="var(--sp-5)",me.innerHTML='<h3 style="margin-bottom:var(--sp-4); font-size:var(--fs-md); font-weight:700;">Jadwal Produksi Terbaru</h3>',me.appendChild(DataTableComponent.create({columns:[{key:"date",label:"Tanggal",render:re=>PMCStore.formatDate(re)},{key:"skuCount",label:"Total SKU",align:"center"},{key:"total",label:"Total Qty",align:"right",render:re=>PMCStore.formatNumber(re)},{key:"status",label:"Status",align:"center",render:re=>re==="converted"?'<span class="badge badge-success">Selesai</span>':'<span class="badge badge-warning">Draft</span>'}],data:x})),n||t.appendChild(me),l.appendChild(t);const ve=()=>new Promise(re=>setTimeout(re,0));setTimeout(async()=>{try{const re=[{key:"SH1",label:"Shift 1",color:"#6c5ce7",glow:"rgba(108, 92, 231, 0.7)"},{key:"SH2",label:"Shift 2",color:"#00e0a3",glow:"rgba(0, 224, 163, 0.7)"},{key:"SH3",label:"Shift 3",color:"#00d2ff",glow:"rgba(0, 210, 255, 0.7)"}];for(const ue of re){const ye=await PMCStore.calculateShiftProgress(ue.key,e),fe=document.getElementById(`ring-${ue.key}`);if(fe){const $e=`conic-gradient(${ue.color} ${ye}%, transparent 0)`;fe.querySelector(".radial-ring").style.background=$e,fe.querySelector(".radial-ring").style.setProperty("--ring-glow",ue.glow),fe.querySelector(".radial-ring-value").innerText=`${ye}%`,fe.querySelector(".radial-ring-label").style.textShadow=`0 0 5px ${ue.glow}`}await ve()}await ve();const le=await PMCStore.getPriorityAlerts(e);await ve();const ge=document.getElementById("radar-defisit-card");if(ge&&le){const ue=le.filter(fe=>fe.status==="KRITIS").length,ye=StatCardComponent.create({icon:ue>0?"🚨":"✅",label:"Radar Kritis Material",value:ue>0?`${ue} Kritis`:"Aman",colorType:ue>0?"danger":"success"});ye.id="radar-defisit-card",ye.classList.add("glass-card"),ge.replaceWith(ye)}const he=document.getElementById("priority-grid-container");he&&le&&le.length>0&&(he.innerHTML="",le.forEach(ue=>{const ye=ue.status==="KRITIS",fe=document.createElement("div");fe.className=`priority-card ${ye?"priority-card--kritis":"priority-card--warning"}`,fe.innerHTML=`
                <div class="priority-status ${ye?"priority-status--kritis":"priority-status--warning"}">
                  ${ye?"🔴":"🟡"} STATUS: ${ue.status}
                </div>
                <div class="priority-material">
                  ${ue.material}
                  <span class="priority-block-badge"> ${ue.blockLabel}</span>
                </div>
                <div class="priority-details">
                  <div>Stok: <strong>${PMCStore.formatNumber(ue.actual)} Pcs</strong></div>
                  ${ue.incoming>0?`<div style="color:#00d2ff">OTW: <strong>${PMCStore.formatNumber(ue.incoming)}</strong></div>`:""}
                </div>
                <div class="priority-footer">
                  Kirim: <strong>${ue.bufferPallets} Palet</strong> (@ ${PMCStore.formatNumber(ue.palletQty)} pcs)
                </div>
              `,he.appendChild(fe)})),await ve();const{shiftKey:xe,currentSlot:ke}=y();let be=0;ke?be=await c(xe,ke.id):be=await PMCStore.calculateShiftProgress(xe);const Ce=document.getElementById("delivery-widget-progress"),Te=document.getElementById("delivery-widget-bar");Ce&&(Ce.innerText=`${be}%`),Te&&(Te.style.width=`${be}%`)}catch(re){console.warn("Deferred render error:",re.message)}},50)}catch(a){console.error("Dashboard error:",a),l.innerHTML=`<div class="alert alert-danger" style="margin:20px;">Gagal memuat data: ${a.message}</div>`}finally{B=!1}TopbarComponent.render("/dashboard")}function P(){return e||PMCStore.getLogicalDateStr()}async function I(s){const{shiftKey:o,shiftLabel:n,currentSlot:l,nextSlot:a,now:r,slots:k}=y(),h=P();let p="...";const d=`${h}_${o}_${l?l.id:1}`;PMCStore.activeDeliveries.find(t=>t.compositeKey===d);const x=t=>String(t).padStart(2,"0"),E=`${x(r.getHours())}:${x(r.getMinutes())}:${x(r.getSeconds())}`,b=PMCStore.getLogicalDateStr(),v=S==="LIVE"&&(!e||e===b);let m=v?`<div id="dashboard-live-clock" style="font-family:'JetBrains Mono', 'Fira Code', monospace; font-size:1.6rem; font-weight:800; color:#00d2ff; text-shadow:0 0 15px rgba(0,210,255,0.5), 0 0 30px rgba(0,210,255,0.2); letter-spacing:2px;">${E}</div>
       <div style="font-size:0.65rem; color:var(--text-secondary); margin-top:2px;" class="live-pulse">🔴 WAKTU SERVER LIVE</div>`:`<div style="font-family:'JetBrains Mono', 'Fira Code', monospace; font-size:1.6rem; font-weight:800; color:var(--text-secondary); text-shadow:0 0 15px rgba(255,255,255,0.1); letter-spacing:2px;">REKAPITULASI</div>
       <div style="font-size:0.65rem; color:var(--text-secondary); margin-top:2px;">MODE RIWAYAT HISTORIS</div>`,f=h;try{const t=h.split("-");f=`${t[2]} ${["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"][parseInt(t[1])-1]} ${t[0]}`}catch{}r.getHours()*60+r.getMinutes();let i="";k.forEach(t=>{let w="upcoming",C="⏳";l&&t.id===l.id?(w="active",C="🔴"):l&&t.id<l.id&&(w="completed",C="✅");const g={active:"linear-gradient(135deg, rgba(108,92,231,0.3), rgba(0,210,255,0.15))",completed:"rgba(0,224,163,0.1)",upcoming:"rgba(255,255,255,0.03)"},L={active:"1.5px solid var(--accent)",completed:"1px solid rgba(0,224,163,0.3)",upcoming:"1px solid rgba(255,255,255,0.08)"},H={active:"0 0 12px rgba(108,92,231,0.4)",completed:"none",upcoming:"none"};i+=`
        <div style="
          flex:1; min-width:120px; padding:10px 12px; border-radius:10px;
          background:${g[w]}; border:${L[w]};
          box-shadow:${H[w]}; text-align:center;
          transition: all 0.3s ease;
          ${w==="active"?"transform:scale(1.03);":""}
        ">
          <div style="font-size:0.75rem; margin-bottom:4px;">${C} Group ${t.id}</div>
          <div style="font-weight:700; font-size:0.85rem; color:${w==="active"?"var(--accent)":w==="completed"?"#00e0a3":"var(--text-secondary)"};">${t.label}</div>
          <div style="font-size:0.65rem; margin-top:4px; color:var(--text-secondary);">${w==="active"?"SEDANG BERJALAN":w==="completed"?"Selesai":"Menunggu"}</div>
        </div>
      `}),s.innerHTML=`
      <div class="delivery-track">
        <div class="track-endpoint track-left" title="Gudang Transit">
          <svg width="44" height="40" viewBox="0 0 44 40">
            <rect x="4" y="14" width="36" height="22" rx="2" fill="#0b1628" stroke="#00d2ff" stroke-width="1.2"/>
            <polygon points="22,2 2,14 42,14" fill="#0d1f35" stroke="#00d2ff" stroke-width="1.2"/>
            <rect x="14" y="22" width="16" height="14" rx="1" fill="#0a1929" stroke="#00d2ff" stroke-width="0.8"/>
            <line x1="14" y1="26" x2="30" y2="26" stroke="#00d2ff" opacity="0.3" stroke-width="0.6"/>
            <line x1="14" y1="30" x2="30" y2="30" stroke="#00d2ff" opacity="0.3" stroke-width="0.6"/>
            <line x1="14" y1="34" x2="30" y2="34" stroke="#00d2ff" opacity="0.3" stroke-width="0.6"/>
            <rect x="6" y="18" width="5" height="4" rx="1" fill="#00d2ff" opacity="0.2"/>
            <rect x="33" y="18" width="5" height="4" rx="1" fill="#00d2ff" opacity="0.2"/>
            <rect x="18" y="24" width="8" height="2" rx="0.5" fill="#00d2ff" opacity="0.15"/>
          </svg>
          <span class="track-label">Gudang</span>
        </div>
        <div class="track-road">
          <div class="aurora-trail"></div>
          <div class="animated-truck-wrapper">
            <svg class="truck-svg" width="48" height="32" viewBox="0 0 48 32">
              <rect x="0" y="4" width="28" height="18" rx="3" fill="#1e3a5f" stroke="#00d2ff" stroke-width="1.2"/>
              <rect x="2" y="6" width="24" height="14" rx="2" fill="#0d2137" opacity="0.8"/>
              <line x1="9" y1="6" x2="9" y2="20" stroke="#00d2ff" opacity="0.15" stroke-width="0.8"/>
              <line x1="18" y1="6" x2="18" y2="20" stroke="#00d2ff" opacity="0.15" stroke-width="0.8"/>
              <rect x="28" y="8" width="16" height="14" rx="3" fill="#2a4a6b" stroke="#00d2ff" stroke-width="1.2"/>
              <rect x="34" y="10" width="8" height="6" rx="2" fill="#0a1929" stroke="#38bdf8" stroke-width="0.8"/>
              <circle cx="45" cy="18" r="2" fill="#fbbf24"/>
              <circle cx="45" cy="18" r="4" fill="#fbbf24" opacity="0.15"/>
              <circle cx="8" cy="24" r="5" fill="#1a1a2e" stroke="#64748b" stroke-width="1.5"/>
              <circle cx="8" cy="24" r="2" fill="#334155"/>
              <circle cx="36" cy="24" r="5" fill="#1a1a2e" stroke="#64748b" stroke-width="1.5"/>
              <circle cx="36" cy="24" r="2" fill="#334155"/>
              <rect x="0" y="20" width="3" height="3" rx="1" fill="#475569"/>
            </svg>
            <div class="exhaust-container">
              <div class="exhaust-puff"></div>
              <div class="exhaust-puff"></div>
              <div class="exhaust-puff"></div>
              <div class="exhaust-puff"></div>
            </div>
          </div>
        </div>
        <div class="track-endpoint track-right" title="Line Produksi">
          <svg width="44" height="40" viewBox="0 0 44 40">
            <rect x="4" y="12" width="36" height="24" rx="2" fill="#0b1628" stroke="#00e0a3" stroke-width="1.2"/>
            <polygon points="4,12 12,4 12,12" fill="#0d1f35" stroke="#00e0a3" stroke-width="1"/>
            <polygon points="12,12 20,4 20,12" fill="#0d1f35" stroke="#00e0a3" stroke-width="1"/>
            <polygon points="20,12 28,4 28,12" fill="#0d1f35" stroke="#00e0a3" stroke-width="1"/>
            <polygon points="28,12 36,4 36,12" fill="#0d1f35" stroke="#00e0a3" stroke-width="1"/>
            <rect x="36" y="2" width="5" height="10" rx="1" fill="#0d1f35" stroke="#00e0a3" stroke-width="1"/>
            <circle cx="15" cy="24" r="5" fill="none" stroke="#00e0a3" stroke-width="1" opacity="0.6"/>
            <circle cx="15" cy="24" r="2" fill="#00e0a3" opacity="0.3"/>
            <line x1="15" y1="19" x2="15" y2="21" stroke="#00e0a3" stroke-width="1" opacity="0.5"/>
            <line x1="15" y1="27" x2="15" y2="29" stroke="#00e0a3" stroke-width="1" opacity="0.5"/>
            <line x1="10" y1="24" x2="12" y2="24" stroke="#00e0a3" stroke-width="1" opacity="0.5"/>
            <line x1="18" y1="24" x2="20" y2="24" stroke="#00e0a3" stroke-width="1" opacity="0.5"/>
            <rect x="24" y="28" width="14" height="3" rx="1" fill="#00e0a3" opacity="0.15"/>
            <circle cx="26" cy="31" r="2" fill="#0b1628" stroke="#00e0a3" stroke-width="0.8" opacity="0.4"/>
            <circle cx="36" cy="31" r="2" fill="#0b1628" stroke="#00e0a3" stroke-width="0.8" opacity="0.4"/>
            <rect x="27" y="20" width="6" height="8" rx="1" fill="#0a1929" stroke="#00e0a3" stroke-width="0.8"/>
          </svg>
          <span class="track-label" style="color:#00e0a3;">Produksi</span>
        </div>
      </div>
      <div class="glass-card" style="border-left:4px solid var(--accent); padding:var(--sp-5);">
        <!-- Live Clock & Date Header -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--sp-4); padding-bottom:var(--sp-3); border-bottom:1px solid rgba(255,255,255,0.06);">
          <div>
            <div style="display:flex; align-items:center; gap:var(--sp-3); margin-bottom:4px;">
              <h3 style="color:var(--accent); font-size:var(--fs-base); font-weight:700; display:flex; align-items:center; margin: 0;">
                <span class="live-pulse" style="width:6px; height:6px; background-color:var(--accent);"></span> Aktual Pengiriman ${n}
              </h3>
              <a href="#/distribution/hourly" style="background:rgba(108, 92, 231, 0.1); color:var(--accent); border:1px solid rgba(108, 92, 231, 0.3); padding: 3px 8px; font-size: 0.7rem; border-radius: 4px; text-decoration:none; transition:all 0.2s;">Detail ↗</a>
            </div>
            <div style="font-size:var(--fs-xs); color:var(--text-secondary);" id="dashboard-live-date">${f}</div>
          </div>
          <div style="text-align:right;">
            ${m}
          </div>
        </div>

        <!-- Progress Bar -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--sp-3);">
          <span style="font-size:var(--fs-sm); color:var(--text-secondary);">Progress Pengiriman</span>
          <span id="delivery-widget-progress" style="font-weight:700; font-size:var(--fs-lg); text-shadow: 0 0 10px var(--accent-glow);">${p}%</span>
        </div>
        <div style="height:10px; background:var(--bg-surface-2); border-radius:5px; overflow:hidden; margin-bottom:var(--sp-5);">
          <div id="delivery-widget-bar" style="height:100%; width:0%; background:var(--accent); transition: width 0.5s ease;"></div>
        </div>

        <!-- Slot Timeline -->
        <div style="margin-bottom:var(--sp-3);">
          <div style="font-size:var(--fs-xs); color:var(--text-secondary); margin-bottom:var(--sp-3); font-weight:600; text-transform:uppercase; letter-spacing:1px;">Timeline Pengiriman ${n}</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${i}
          </div>
        </div>

        <!-- Current & Next Info -->
        <div style="display:flex; justify-content:space-between; font-size:var(--fs-sm); color:var(--text-secondary); padding-top:var(--sp-3); border-top:1px solid rgba(255,255,255,0.06);">
          <span> Aktif: ${l?`Group ${l.id} (${l.label})`:"N/A"}</span>
          <span>⏭ Selanjutnya: ${a?`Group ${a.id} (${a.label})`:"Shift Selesai"}</span>
        </div>
      </div>
    `,window._dashboardClockTimer&&clearInterval(window._dashboardClockTimer),v&&(window._dashboardClockTimer=setInterval(()=>{const t=document.getElementById("dashboard-live-clock"),w=document.getElementById("dashboard-live-date");if(!t){clearInterval(window._dashboardClockTimer);return}const C=new Date,g=A=>String(A).padStart(2,"0");t.innerHTML=`${g(C.getHours())}:${g(C.getMinutes())}:${g(C.getSeconds())} WAKTU SERVER LIVE`;const L=["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"],H=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];w&&(w.textContent=`${L[C.getDay()]}, ${C.getDate()} ${H[C.getMonth()]} ${C.getFullYear()}`)},1e3))}function y(){const s=new Date,o=s.getHours()*60+s.getMinutes(),n=PMCStore.getLogicalDateStr(),l=S==="LIVE"&&(!e||e===n),a=P(),r=ShiftConfig.getSlots(a);let k="SH3",h="Shift 3";l?(k=ShiftConfig.detectCurrentShift(a,o),h=k==="SH1"?"Shift 1":k==="SH2"?"Shift 2":"Shift 3"):(k=S!=="LIVE"?S:"SH1",h=k==="SH1"?"Shift 1":k==="SH2"?"Shift 2":"Shift 3");const p=r[k];let d=null,x=null;if(l)for(let E=0;E<p.length;E++){const b=p[E];let v=!1;if(k==="SH3"&&b.id===1?v=o>=b.startMins||o<b.endMins:v=o>=b.startMins&&o<b.endMins,v){d=b,x=p[E+1]||null;break}}else d=null;if(!d&&l){for(let E=0;E<p.length;E++){const b=p[E],v=(k==="SH3"&&b.startMins<420,b.startMins);if(o<v||k==="SH3"&&b.id===1&&o<b.startMins){d=p[Math.max(0,E-1)],x=b;break}}d||(d=p[p.length-1],x=null)}return{shiftKey:k,shiftLabel:h,currentSlot:d,nextSlot:x,now:s,slots:p}}async function c(s,o){var p,d;const n=P(),l=await PMCStore.getHourlyDistribution(n);let a=0;l&&l.length>0&&l.forEach(x=>{x.slots&&x.slots[s]&&x.slots[s][o-1]&&(a+=x.slots[s][o-1].pallets||0)});let r=0;const k=`${n}_${s}_${o}`,h=PMCStore.activeDeliveries.find(x=>x.id===k||x.compositeKey===k);return h&&h.items&&h.items.forEach(x=>{const E=x.materialName||x.material;let b=0;if(x.scans&&x.scans.forEach(v=>{b+=v.qtyPallet||1}),b>0&&l){const v=l.find(m=>m.name===E);if(v&&v.slots&&v.slots[s]&&v.slots[s][o-1]){const m=v.slots[s][o-1].details||[];let f=0;for(let i=0;i<Math.min(b,m.length);i++)f+=m[i].qty||0;if(b>m.length&&m.length>0){const i=(v.slots[s][o-1].pallets||0)/m.length;f+=(b-m.length)*i}r+=f}}}),console.log(`[Dashboard] calculateSlotProgress(${s}, Slot ${o}):`,{deliveryId:k,foundDelivery:!!h,deliveryStatus:h==null?void 0:h.status,itemCount:(p=h==null?void 0:h.items)==null?void 0:p.length,items:(d=h==null?void 0:h.items)==null?void 0:d.map(x=>{var E;return{mat:x.material||x.materialName,scansCount:(E=x.scans)==null?void 0:E.length,scanned:x.scanned}}),totalSPBPcs:a,totalScannedPcs:Math.round(r),hourlyMaterials:l==null?void 0:l.map(x=>x.name)}),a>0?Math.round(r/a*100):0}return{render:T}})();window.DashboardPage=We;const Ge=(()=>{let e="",S="",B=1;const T=10;let P=!1;function I(){if(window.location.hash!=="#/master/sku")return;ChartWrapper.destroyAll();const c=document.getElementById("page-content");c.innerHTML="",P||(PMCStore.on("skuChanged",()=>{window.location.hash==="#/master/sku"&&I()}),P=!0);const s=document.createElement("div");s.className="page-enter";const o=document.createElement("button");o.className="btn btn-primary",o.innerHTML="+ Tambah SKU",o.addEventListener("click",()=>y()),TopbarComponent.render("/master/sku",[o]);const n=document.createElement("div");n.className="toolbar";const l=document.createElement("div");l.className="search-input",l.innerHTML='<span class="icon"></span>';const a=document.createElement("input");a.placeholder="Cari SKU...",a.value=e,a.addEventListener("input",m=>{e=m.target.value,B=1,I()}),l.appendChild(a),n.appendChild(l);const r=document.createElement("select");r.className="filter-select",r.innerHTML='<option value="">Semua UOM</option>',[...new Set(PMCStore.skuList.map(m=>m.uom))].forEach(m=>{r.innerHTML+=`<option value="${m}" ${S===m?"selected":""}>${m}</option>`}),r.addEventListener("change",m=>{S=m.target.value,B=1,I()}),n.appendChild(r),s.appendChild(n);let h=PMCStore.skuList.filter(m=>{const f=!e||m.code.toLowerCase().includes(e.toLowerCase())||m.name.toLowerCase().includes(e.toLowerCase()),i=!S||m.uom===S;return f&&i});const p=h.length,d=h.slice((B-1)*T,B*T),x=document.createElement("div");x.className="section",x.appendChild(DataTableComponent.create({columns:[{key:"code",label:"Oracle Code"},{key:"name",label:"Nama SKU"},{key:"category",label:"Kategori",render:m=>m||"-"},{key:"uom",label:"UOM",align:"center",render:m=>`<span class="badge badge-accent">${m}</span>`}],data:d,actions:[{icon:"✏️",label:"Edit",onClick:m=>y(m)},{icon:"🗑",label:"Hapus",onClick:m=>{confirm(`Hapus SKU ${m.code}?`)&&(PMCStore.deleteSKU(m.id),ToastComponent.show("Menghapus SKU...","info"))}}]})),s.appendChild(x),s.appendChild(PaginationComponent.create({totalItems:p,perPage:T,currentPage:B,onChange:m=>{B=m,I()}}));const E=document.createElement("div");E.className="divider",s.appendChild(E);const b=document.createElement("div");b.className="section";const v=document.createElement("div");v.className="section-header",v.innerHTML='<h3 class="section-title">📐 Konversi Satuan (UOM Mapping)</h3>',b.appendChild(v),b.appendChild(DataTableComponent.create({columns:[{key:"uom",label:"UOM"},{key:"unit",label:"Satuan"},{key:"conversion",label:"Konversi"}],data:PMCStore.uomConversions})),s.appendChild(b),c.appendChild(s)}function y(c){const s=!!c,o=document.createElement("div");o.innerHTML=`
      <div class="form-group">
        <label class="form-label">Oracle Code</label>
        <input class="form-input" id="sku-code" value="${(c==null?void 0:c.code)||""}" placeholder="Contoh: SKU007" ${s?"readonly":""} />
      </div>
      <div class="form-group">
        <label class="form-label">Nama SKU</label>
        <input class="form-input" id="sku-name" value="${(c==null?void 0:c.name)||""}" placeholder="Contoh: ABC Mocca 250g" />
      </div>
      <div class="form-group">
        <label class="form-label">Kategori</label>
        <input class="form-input" id="sku-category" value="${(c==null?void 0:c.category)||""}" placeholder="Contoh: Kopi / Susu" />
      </div>
      <div class="form-group">
        <label class="form-label">UOM</label>
        <select class="form-input" id="sku-uom">
          <option value="BOX" ${(c==null?void 0:c.uom)==="BOX"?"selected":""}>BOX</option>
          <option value="PCS" ${(c==null?void 0:c.uom)==="PCS"?"selected":""}>PCS</option>
          <option value="KG" ${(c==null?void 0:c.uom)==="KG"?"selected":""}>KG</option>
        </select>
      </div>
    `,ModalComponent.open({title:s?"Edit SKU":"Tambah SKU Baru",body:o,onSave:()=>{const n=document.getElementById("sku-code").value.trim(),l=document.getElementById("sku-name").value.trim(),a=document.getElementById("sku-category").value.trim(),r=document.getElementById("sku-uom").value;if(!n||!l){ToastComponent.show("Kode dan Nama wajib diisi","error");return}console.log("DEBUG: Attempting to save SKU:",{code:n,name:l,category:a,uom:r}),s?(PMCStore.updateSKU(c.id,{name:l,category:a,uom:r}),ToastComponent.show("Memperbarui SKU...","info")):(PMCStore.addSKU({code:n,name:l,category:a,uom:r}),ToastComponent.show("Menyimpan SKU baru...","info")),ModalComponent.close()}})}return{render:I}})();window.MasterSKUPage=Ge;const Je=(()=>{let e="";const S=new Set;let B=!1;function T(){if(window.location.hash!=="#/master/bom")return;ChartWrapper.destroyAll();const y=document.getElementById("page-content");y.innerHTML="",B||(PMCStore.on("bomChanged",()=>{window.location.hash==="#/master/bom"&&T()}),B=!0);const c=document.createElement("div");c.className="page-enter";const s=document.createElement("button");s.className="btn btn-primary",s.innerHTML="+ Tambah BOM",s.addEventListener("click",()=>P()),TopbarComponent.render("/master/bom",[s]);const o=document.createElement("div");o.className="toolbar";const n=document.createElement("div");n.className="search-input",n.innerHTML='<span class="icon"></span>';const l=document.createElement("input");l.placeholder="Cari SKU / Komponen...",l.value=e,l.addEventListener("input",r=>{e=r.target.value,T()}),n.appendChild(l),o.appendChild(n),c.appendChild(o);const a=PMCStore.bomData.filter(r=>{const k=PMCStore.getSKU(r.skuId);if(!k)return!1;if(!e)return!0;const h=e.toLowerCase();return k.code.toLowerCase().includes(h)||k.name.toLowerCase().includes(h)||r.components.some(p=>p.name.toLowerCase().includes(h))});a.length===0&&(c.innerHTML+='<div class="empty-state"><div class="empty-state-icon">📭</div><div class="empty-state-text">Tidak ada BOM ditemukan</div></div>'),a.forEach(r=>{const k=PMCStore.getSKU(r.skuId),h=S.has(r.skuId),p=document.createElement("div");p.className=`accordion-item ${h?"open":""}`;const d=document.createElement("div");d.className="accordion-header",d.innerHTML=`
        <span class="accordion-arrow"></span>
        <span class="accordion-title">${(k==null?void 0:k.code)||r.skuId} — ${(k==null?void 0:k.name)||"Unknown"}</span>
        <span class="accordion-badge badge badge-accent">${r.components.length} komponen</span>
      `,d.addEventListener("click",()=>{S.has(r.skuId)?S.delete(r.skuId):S.add(r.skuId),T()}),p.appendChild(d);const x=document.createElement("div");if(x.className="accordion-body",h){x.appendChild(DataTableComponent.create({columns:[{key:"name",label:"Komponen"},{key:"oracleCode",label:"Kode Oracle",render:b=>b||'<span style="color:var(--text-muted)">-</span>'},{key:"coefficient",label:"Koefisien",align:"right",render:b=>PMCStore.formatDecimal(b,6)},{key:"uom",label:"UOM",align:"center",render:b=>`<span class="badge badge-accent">${b}</span>`},{key:"line",label:"Line",align:"center",render:b=>b?`<span class="badge badge-primary">Line ${b.split(",").join(", ")}</span>`:'<span class="badge">Semua Line</span>'},{key:"rounding",label:"Pembulatan",align:"center",render:b=>b==="ceiling"?"⬆ Ceiling":b}],data:r.components,actions:[{icon:"✏️",label:"Edit",onClick:(b,v)=>I(r.skuId,v,b)},{icon:"🗑",label:"Hapus",onClick:(b,v)=>{confirm(`Hapus komponen ${b.name}?`)&&(PMCStore.deleteBOMComponent(r.skuId,v),ToastComponent.show("Menghapus komponen...","info"))}}]}));const E=document.createElement("button");E.className="btn btn-secondary btn-sm",E.style.marginTop="var(--sp-3)",E.innerHTML="+ Tambah Komponen",E.addEventListener("click",()=>I(r.skuId)),x.appendChild(E)}p.appendChild(x),c.appendChild(p)}),y.appendChild(c)}function P(){const y=PMCStore.skuList.filter(s=>!PMCStore.getBOM(s.id));if(y.length===0){ToastComponent.show("Semua SKU sudah memiliki BOM","info");return}const c=document.createElement("div");c.innerHTML=`
      <div class="form-group">
        <label class="form-label">Pilih SKU</label>
        <select class="form-input" id="bom-sku">
          ${y.map(s=>`<option value="${s.id}">${s.code} — ${s.name}</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Nama Komponen Pertama</label>
        <input class="form-input" id="bom-comp-name" placeholder="Contoh: Karton" />
      </div>
      <div class="form-group">
        <label class="form-label">Kode Oracle</label>
        <input class="form-input" id="bom-comp-oracle" placeholder="Contoh: ORC-123" />
      </div>
      <div class="form-group">
        <label class="form-label">Koefisien</label>
        <input class="form-input" id="bom-comp-coef" type="number" step="any" value="1" />
      </div>
      <div class="form-group">
        <label class="form-label">UOM</label>
        <select class="form-input" id="bom-comp-uom">
          <option value="PCS">PCS</option>
          <option value="ROL">ROL</option>
          <option value="KG">KG</option>
          <option value="LBR">LBR</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Pembulatan</label>
        <select class="form-input" id="bom-comp-round">
          <option value="ceiling">⬆ Ceiling</option>
          <option value="2decimal">2 Desimal</option>
          <option value="3decimal">3 Desimal</option>
          <option value="4decimal">4 Desimal</option>
        </select>
      </div>
    `,ModalComponent.open({title:"Tambah BOM Baru",body:c,onSave:()=>{const s=document.getElementById("bom-sku").value,o={name:document.getElementById("bom-comp-name").value.trim(),oracleCode:document.getElementById("bom-comp-oracle").value.trim(),coefficient:parseFloat(document.getElementById("bom-comp-coef").value)||0,uom:document.getElementById("bom-comp-uom").value,rounding:document.getElementById("bom-comp-round").value,line:""};if(!o.name){ToastComponent.show("Nama komponen wajib diisi","error");return}PMCStore.addBOMComponent(s,o),S.add(s),ModalComponent.close(),ToastComponent.show("Menyimpan BOM baru...","info")}})}function I(y,c,s){const o=s!==void 0,l=(PMCStore.getLinesForSku(y)||[]).map(r=>{const k=s!=null&&s.line?s.line.split(",").map(h=>h.trim()).includes(r):!1;return`<label class="checkbox-label" style="display:inline-block; margin-right:12px; margin-bottom:8px;">
                <input type="checkbox" name="comp-line-cb" value="${r}" ${k?"checked":""}> Line ${r}
              </label>`}).join(""),a=document.createElement("div");a.innerHTML=`
      <div class="form-group">
        <label class="form-label">Nama Komponen</label>
        <input class="form-input" id="comp-name" value="${(s==null?void 0:s.name)||""}" placeholder="Contoh: Plastik Mocca" />
      </div>
      <div class="form-group">
        <label class="form-label">Kode Oracle</label>
        <input class="form-input" id="comp-oracle" value="${(s==null?void 0:s.oracleCode)||""}" placeholder="Contoh: ORC-123" />
      </div>
      <div class="form-group">
        <label class="form-label">Koefisien (per 1 Box)</label>
        <input class="form-input" id="comp-coef" type="number" step="any" value="${(s==null?void 0:s.coefficient)||1}" />
      </div>
      <div class="form-group">
        <label class="form-label">UOM</label>
        <select class="form-input" id="comp-uom">
          <option value="PCS" ${(s==null?void 0:s.uom)==="PCS"?"selected":""}>PCS</option>
          <option value="ROL" ${(s==null?void 0:s.uom)==="ROL"?"selected":""}>ROL</option>
          <option value="KG" ${(s==null?void 0:s.uom)==="KG"?"selected":""}>KG</option>
          <option value="LBR" ${(s==null?void 0:s.uom)==="LBR"?"selected":""}>LBR</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Terapkan pada Line (Kosongkan jika berlaku untuk Semua Line)</label>
        <div id="comp-line-container" style="padding: 10px; border: 1px solid var(--border-color); border-radius: 6px; background: var(--bg-body);">
          ${l||'<em style="color:var(--text-muted);font-size:12px;">Belum ada Line yang di-assign ke SKU ini</em>'}
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Pembulatan</label>
        <select class="form-input" id="comp-round">
          <option value="ceiling" ${(s==null?void 0:s.rounding)==="ceiling"?"selected":""}>⬆ Ceiling</option>
          <option value="2decimal" ${(s==null?void 0:s.rounding)==="2decimal"?"selected":""}>2 Desimal</option>
          <option value="3decimal" ${(s==null?void 0:s.rounding)==="3decimal"?"selected":""}>3 Desimal</option>
          <option value="4decimal" ${(s==null?void 0:s.rounding)==="4decimal"?"selected":""}>4 Desimal</option>
        </select>
      </div>
    `,ModalComponent.open({title:o?"Edit Komponen":"Tambah Komponen",body:a,onSave:()=>{const r=Array.from(document.querySelectorAll('input[name="comp-line-cb"]:checked')).map(h=>h.value),k={name:document.getElementById("comp-name").value.trim(),oracleCode:document.getElementById("comp-oracle").value.trim(),coefficient:parseFloat(document.getElementById("comp-coef").value)||0,uom:document.getElementById("comp-uom").value,rounding:document.getElementById("comp-round").value,line:r.length>0?r.join(","):null};if(!k.name){ToastComponent.show("Nama komponen wajib diisi","error");return}o?PMCStore.updateBOMComponent(y,c,k):PMCStore.addBOMComponent(y,k),ModalComponent.close(),ToastComponent.show(o?"Menyimpan perubahan...":"Menambahkan komponen...","info")}})}return{render:T}})();window.MasterBOMPage=Je;const Qe=(()=>{let e=[],S=[],B="";const T={A:{bg:"rgba(99, 102, 241, 0.15)",color:"#818cf8",border:"rgba(99, 102, 241, 0.3)"},B:{bg:"rgba(16, 185, 129, 0.15)",color:"#34d399",border:"rgba(16, 185, 129, 0.3)"},C:{bg:"rgba(245, 158, 11, 0.15)",color:"#fbbf24",border:"rgba(245, 158, 11, 0.3)"},D:{bg:"rgba(239, 68, 68, 0.15)",color:"#f87171",border:"rgba(239, 68, 68, 0.3)"},E:{bg:"rgba(168, 85, 247, 0.15)",color:"#c084fc",border:"rgba(168, 85, 247, 0.3)"},F:{bg:"rgba(6, 182, 212, 0.15)",color:"#22d3ee",border:"rgba(6, 182, 212, 0.3)"},G:{bg:"rgba(234, 88, 12, 0.15)",color:"#fb923c",border:"rgba(234, 88, 12, 0.3)"},H:{bg:"rgba(139, 92, 246, 0.15)",color:"#a78bfa",border:"rgba(139, 92, 246, 0.3)"}};let P=!1;function I(n){return T[n]||{bg:"rgba(148,163,184,0.15)",color:"#94a3b8",border:"rgba(148,163,184,0.3)"}}function y(n){if(!n)return"";const l=I(n);return`<span style="display:inline-block;padding:2px 7px;border-radius:5px;font-size:0.7rem;font-weight:600;background:${l.bg};color:${l.color};border:1px solid ${l.border}">${n}</span>`}function c(){const n=new Set;PMCStore.bomData&&PMCStore.bomData.forEach(l=>{l.components&&l.components.forEach(a=>n.add(a.name))}),e=[...n].sort(),S=PMCStore.getBlockLayout()}function s(){if(window.location.hash!=="#/master/block")return;P||(PMCStore.on("layoutChanged",()=>{window.location.hash==="#/master/block"&&(c(),s())}),P=!0),(!S||S.length===0)&&c(),ChartWrapper.destroyAll();const n=document.getElementById("page-content");n.innerHTML="";const l=document.createElement("div");l.className="page-enter";const a=document.createElement("div");a.className="page-header",a.style.display="flex",a.style.justifyContent="space-between",a.style.alignItems="center",a.innerHTML=`
      <div>
        <h2 class="page-title">Master Layout Blok</h2>
        <p class="page-subtitle">Atur material dan line produksi pada setiap baris blok pabrik</p>
      </div>
    `;const r=document.createElement("button");r.className="btn btn-success btn-lg",r.innerHTML="💾 Simpan Konfigurasi",r.addEventListener("click",o),a.appendChild(r),l.appendChild(a);const k=document.createElement("div");k.className="alert alert-info",k.style.marginBottom="var(--sp-6)",k.innerHTML=`
      <span class="alert-icon"></span>
      <span>Pilih SKU per blok, lalu klik <strong>badge Line</strong> di setiap baris untuk mengaktifkan/menonaktifkan line. Jangan lupa klik <strong>Simpan</strong>.</span>
    `,l.appendChild(k);const h=t=>!t||t.length===0?[]:PMCStore.skuList.filter(w=>t.includes(w.category)),p=t=>{const w=h(t),C=new Set;return w.forEach(g=>{PMCStore.getLinesForSku(g.id).forEach(L=>C.add(L))}),[...C].sort()},d=t=>{const w=h(t),C=new Set;return w.forEach(g=>{const L=PMCStore.getBOM(g.id);L&&L.components&&L.components.forEach(H=>C.add(H.name))}),[...C].sort()},x=new Set;S.forEach(t=>{t.skuCategories&&t.skuCategories.length>0&&p(t.skuCategories).forEach(w=>x.add(w))});const E=[...x].sort(),b=document.createElement("div");b.style.display="flex",b.style.alignItems="center",b.style.gap="12px",b.style.marginBottom="var(--sp-4)",b.style.flexWrap="wrap";const v=document.createElement("span");v.style.fontSize="var(--fs-sm)",v.style.fontWeight="600",v.style.color="var(--text-secondary)",v.textContent="🏭 Filter Line:",b.appendChild(v);const m=document.createElement("select");if(m.className="form-input",m.style.width="auto",m.style.minWidth="160px",m.style.padding="6px 10px",m.style.fontSize="var(--fs-sm)",m.innerHTML='<option value="">-- Semua Line --</option>',E.forEach(t=>{m.innerHTML+=`<option value="${t}" ${B===t?"selected":""}>${t}</option>`}),m.addEventListener("change",t=>{B=t.target.value,s()}),b.appendChild(m),B){const t=document.createElement("button");t.className="btn btn-ghost btn-sm",t.style.fontSize="var(--fs-xs)",t.textContent="✕ Reset",t.addEventListener("click",()=>{B="",s()}),b.appendChild(t)}l.appendChild(b);const f=document.createElement("div");if(f.style.display="grid",f.style.gridTemplateColumns="repeat(auto-fill, minmax(380px, 1fr))",f.style.gap="var(--sp-4)",(B?S.filter(t=>!t.skuCategories||t.skuCategories.length===0?!1:p(t.skuCategories).includes(B)):S).forEach(t=>{const w=document.createElement("div");if(w.className="card",w.style.display="flex",w.style.flexDirection="column",w.style.gap="var(--sp-3)",!t.skuCategories)t.skuCategories=[];else if(typeof t.skuCategories=="string")try{t.skuCategories=JSON.parse(t.skuCategories)}catch{t.skuCategories=[]}Array.isArray(t.skuCategories)||(t.skuCategories=[]);const C=t.skuCategories.length>0?p(t.skuCategories):[],g=new Set;t.rows&&t.rows.forEach(U=>{U.lines&&Array.isArray(U.lines)&&U.lines.forEach(X=>g.add(X))});const L=document.createElement("div");L.style.display="flex",L.style.justifyContent="space-between",L.style.alignItems="center",L.style.borderBottom="1px solid var(--border-color)",L.style.paddingBottom="var(--sp-2)";let H=`<div style="display:flex;align-items:center;flex-wrap:wrap;gap:4px;"><h3 style="margin:0;color:var(--accent-color);">📍 Blok ${t.blockCode||t.id}</h3>`;[...g].sort().forEach(U=>{H+=y(U)}),H+="</div>",L.innerHTML=H;const A=document.createElement("button");A.className="btn btn-ghost btn-danger btn-sm",A.textContent="❌",A.title="Hapus Blok",A.addEventListener("click",()=>{confirm(`Yakin hapus Blok ${t.blockCode||t.id}?`)&&(S=S.filter(U=>U.id!==t.id),s())}),L.appendChild(A),w.appendChild(L);const M=document.createElement("div");M.style.display="flex",M.style.flexDirection="column",M.style.gap="var(--sp-2)",M.style.minHeight="60px",t.rows||(t.rows=[{id:"nr-1",rowNumber:1,maxPallets:4},{id:"nr-2",rowNumber:2,maxPallets:4},{id:"nr-3",rowNumber:3,maxPallets:4},{id:"nr-4",rowNumber:4,maxPallets:4}]);const O=document.createElement("div");O.className="form-group",O.style.marginBottom="var(--sp-2)",O.innerHTML='<label class="form-label" style="font-size:11px;margin-bottom:4px;">Setting Kategori SKU untuk Blok ini:</label>';const j=document.createElement("div");j.style.display="flex",j.style.flexDirection="column",j.style.gap="var(--sp-2)";const R=document.createElement("div");R.style.display="flex",R.style.flexWrap="wrap",R.style.gap="6px",t.skuCategories.forEach(U=>{const X=document.createElement("div");X.style.display="flex",X.style.alignItems="center",X.style.background="var(--bg-secondary)",X.style.border="1px solid var(--border-color)",X.style.padding="2px 8px",X.style.borderRadius="var(--radius-sm)",X.style.fontSize="var(--fs-xs)",X.style.fontWeight="500",X.innerHTML=`<span>${U}</span>`;const _=document.createElement("button");_.type="button",_.textContent="✕",_.style.background="none",_.style.border="none",_.style.color="var(--danger-color)",_.style.cursor="pointer",_.style.marginLeft="4px",_.style.padding="0 2px",_.addEventListener("click",()=>{t.skuCategories=t.skuCategories.filter(Z=>Z!==U),t.rows.forEach(Z=>{Z.lines=[]}),s()}),X.appendChild(_),R.appendChild(X)}),j.appendChild(R);const W=[...new Set(PMCStore.skuList.map(U=>U.category).filter(U=>U))].sort().filter(U=>!t.skuCategories.includes(U));if(W.length>0){const U=document.createElement("div");U.style.display="flex",U.style.gap="4px";const X=document.createElement("select");X.className="form-input",X.style.fontSize="var(--fs-xs)",X.style.padding="4px 8px",X.style.flex="1",X.innerHTML='<option value="">-- Tambah Kategori SKU --</option>',W.forEach(_=>{X.innerHTML+=`<option value="${_}">${_}</option>`}),X.addEventListener("change",_=>{_.target.value&&(t.skuCategories.push(_.target.value),t.rows.forEach(Z=>{Z.lines=[]}),s())}),U.appendChild(X),j.appendChild(U)}if(O.appendChild(j),C.length>0){const U=document.createElement("div");U.style.marginTop="6px",U.style.fontSize="10px",U.style.color="var(--text-muted)";let X="Line terpetakan: ";C.forEach(_=>{X+=y(_)+" "}),U.innerHTML=X,O.appendChild(U)}else if(t.skuCategories.length===0){const U=document.createElement("div");U.style.fontSize="10px",U.style.marginTop="6px",U.style.color="var(--text-muted)",U.textContent="Menampilkan semua material karena kategori kosong (Tanpa Filter).",O.appendChild(U)}w.appendChild(O);let G=e;if(t.skuCategories&&t.skuCategories.length>0){const U=d(t.skuCategories);U.length>0?G=U:G=[]}const K=document.createElement("div");K.style.display="flex",K.style.justifyContent="space-between",K.style.alignItems="center",K.style.marginTop="var(--sp-2)",K.innerHTML=`<span style="font-size:var(--fs-xs);color:var(--text-muted);font-weight:600;">Jumlah Baris: ${t.rows.length}</span>`;const Q=document.createElement("button");Q.className="btn btn-ghost btn-sm",Q.style.padding="2px 8px",Q.style.fontSize="var(--fs-xs)",Q.textContent="+ Tambah Baris",Q.addEventListener("click",()=>{const U=t.rows.length>0?Math.max(...t.rows.map(X=>X.rowNumber||parseInt(X.id)||0))+1:1;t.rows.push({id:"nr-"+Date.now(),rowNumber:U,maxPallets:4,material:"",lines:[]}),s()}),K.appendChild(Q),M.appendChild(K);const ee=document.createElement("div");ee.style.display="flex",ee.style.flexDirection="column",ee.style.gap="6px",ee.style.border="1px solid var(--border-color)",ee.style.padding="8px",ee.style.borderRadius="var(--radius-md)",ee.style.background="var(--bg-main)",t.rows.forEach((U,X)=>{if((!U.lines||!Array.isArray(U.lines))&&(U.lines=[]),B&&!U.lines.includes(B))return;const _=document.createElement("div");_.style.background=U.isFlexible?"rgba(124, 58, 237, 0.08)":"var(--bg-secondary)",_.style.border=U.isFlexible?"1.5px solid rgba(124, 58, 237, 0.3)":"1px solid transparent",_.style.padding="8px",_.style.borderRadius="var(--radius-sm)",_.style.display="flex",_.style.flexDirection="column",_.style.gap="6px",_.style.transition="all 0.2s ease";const Z=document.createElement("div");Z.style.display="flex",Z.style.alignItems="center",Z.style.gap="8px";const te=document.createElement("span");te.style.fontSize="var(--fs-sm)",te.style.fontWeight="700",te.style.color="var(--primary-color)",te.style.whiteSpace="nowrap",te.textContent=`${t.blockCode||t.id}.${U.rowNumber||U.id}`,Z.appendChild(te);const u=document.createElement("select");u.className="form-input",u.style.flex="1",u.style.padding="2px 4px",u.style.fontSize="var(--fs-xs)",u.innerHTML='<option value="">-- Kosong --</option>',G.forEach(Y=>{u.innerHTML+=`<option value="${Y}" ${U.material===Y?"selected":""}>${Y}</option>`}),u.addEventListener("change",Y=>{U.material=Y.target.value}),Z.appendChild(u);const $=document.createElement("div");$.style.display="flex",$.style.alignItems="center",$.style.gap="4px",$.innerHTML='<span style="font-size:10px;color:var(--text-muted);">Max:</span>';const D=document.createElement("input");D.type="number",D.className="form-input",D.style.padding="2px 4px",D.style.width="45px",D.style.fontSize="var(--fs-sm)",D.style.textAlign="center",D.value=U.maxPallets,D.min="1",D.addEventListener("change",Y=>{U.maxPallets=parseInt(Y.target.value)||4}),$.appendChild(D),Z.appendChild($);const N=document.createElement("div");N.style.display="flex",N.style.alignItems="center",N.style.gap="4px",N.style.marginLeft="4px",N.title="Tandai sebagai Area Slow Moving (Bisa Campur Barang & Diabaikan Inbound Otomatis)";const F=document.createElement("input");F.type="checkbox",F.checked=U.isFlexible||!1,F.style.cursor="pointer",F.addEventListener("change",Y=>{U.isFlexible=Y.target.checked,s()});const z=document.createElement("span");z.style.fontSize="10px",z.style.fontWeight="700",z.style.color=U.isFlexible?"#7c3aed":"var(--text-muted)",z.textContent="📦 Slow",N.appendChild(F),N.appendChild(z),Z.appendChild(N);const q=document.createElement("button");if(q.textContent="✖",q.style.background="none",q.style.border="none",q.style.color="var(--danger-color)",q.style.cursor="pointer",q.style.fontSize="12px",q.addEventListener("click",()=>{confirm(`Hapus Baris ${t.blockCode||t.id}.${U.rowNumber||U.id}?`)&&(t.rows.splice(X,1),s())}),Z.appendChild(q),_.appendChild(Z),C.length>0){const Y=document.createElement("div");Y.style.display="flex",Y.style.alignItems="center",Y.style.gap="5px",Y.style.flexWrap="wrap";const V=document.createElement("span");V.style.fontSize="10px",V.style.color="var(--text-muted)",V.style.fontWeight="600",V.style.marginRight="2px",V.textContent="Line:",Y.appendChild(V),C.forEach(ae=>{const ne=U.lines.includes(ae),oe=I(ae),se=document.createElement("button");se.type="button",se.style.display="inline-flex",se.style.alignItems="center",se.style.justifyContent="center",se.style.padding="3px 10px",se.style.borderRadius="6px",se.style.fontSize="0.75rem",se.style.fontWeight="600",se.style.cursor="pointer",se.style.transition="all 0.15s ease",se.style.border=`1.5px solid ${ne?oe.color:"var(--border-color)"}`,se.style.background=ne?oe.bg:"transparent",se.style.color=ne?oe.color:"var(--text-muted)",se.style.opacity=ne?"1":"0.5",se.textContent=ae,se.title=ne?`Klik untuk nonaktifkan Line ${ae}`:`Klik untuk aktifkan Line ${ae}`,se.addEventListener("click",()=>{U.lines.includes(ae)?U.lines=U.lines.filter(de=>de!==ae):(U.lines.push(ae),U.lines.sort()),s()}),Y.appendChild(se)}),_.appendChild(Y)}else if(t.skuCategories&&t.skuCategories.length>0){const Y=document.createElement("div");Y.style.fontSize="10px",Y.style.color="var(--text-muted)",Y.style.fontStyle="italic",Y.textContent="Belum ada line terpetakan untuk kategori SKU ini.",_.appendChild(Y)}ee.appendChild(_)}),M.appendChild(ee),w.appendChild(M),f.appendChild(w)}),!B){const t=document.createElement("div");t.className="card",t.style.display="flex",t.style.alignItems="center",t.style.justifyContent="center",t.style.minHeight="150px",t.style.border="2px dashed var(--border-color)",t.style.backgroundColor="transparent",t.style.boxShadow="none",t.style.cursor="pointer",t.innerHTML=`<div style="text-align:center;color:var(--text-secondary);">
        <div style="font-size:2rem;margin-bottom:var(--sp-2);"></div>
        <div style="font-weight:600;">Tambah Blok Baru</div>
      </div>`,t.addEventListener("click",()=>{const w=S.length>0?String.fromCharCode(Math.max(...S.map(C=>C.blockCode?C.blockCode.charCodeAt(0):64))+1):"A";S.push({id:"new-"+Date.now(),blockCode:w,skuCategories:[],rows:[{id:"nr-1",rowNumber:1,maxPallets:4,material:"",lines:[]},{id:"nr-2",rowNumber:2,maxPallets:4,material:"",lines:[]},{id:"nr-3",rowNumber:3,maxPallets:4,material:"",lines:[]},{id:"nr-4",rowNumber:4,maxPallets:4,material:"",lines:[]}]}),s(),window.scrollTo(0,document.body.scrollHeight)}),f.appendChild(t)}l.appendChild(f),n.appendChild(l),TopbarComponent.render("/master/block")}function o(){PMCStore.saveBlockLayout(S),ToastComponent.show("Konfigurasi Master Blok berhasil disimpan!","success")}return{render:s}})();window.MasterBlockPage=Qe;const Xe=(()=>{let e="",S="",B=1;const T=10;let P=new Set;const I={A:{bg:"rgba(99, 102, 241, 0.15)",color:"#818cf8",border:"rgba(99, 102, 241, 0.3)"},B:{bg:"rgba(16, 185, 129, 0.15)",color:"#34d399",border:"rgba(16, 185, 129, 0.3)"},C:{bg:"rgba(245, 158, 11, 0.15)",color:"#fbbf24",border:"rgba(245, 158, 11, 0.3)"},D:{bg:"rgba(239, 68, 68, 0.15)",color:"#f87171",border:"rgba(239, 68, 68, 0.3)"},E:{bg:"rgba(168, 85, 247, 0.15)",color:"#c084fc",border:"rgba(168, 85, 247, 0.3)"},F:{bg:"rgba(6, 182, 212, 0.15)",color:"#22d3ee",border:"rgba(6, 182, 212, 0.3)"},G:{bg:"rgba(234, 88, 12, 0.15)",color:"#fb923c",border:"rgba(234, 88, 12, 0.3)"},H:{bg:"rgba(139, 92, 246, 0.15)",color:"#a78bfa",border:"rgba(139, 92, 246, 0.3)"}};function y(o){const n=I[o]||{bg:"rgba(148,163,184,0.15)",color:"#94a3b8",border:"rgba(148,163,184,0.3)"};return`<span style="display:inline-block;padding:3px 10px;border-radius:6px;font-size:0.78rem;font-weight:600;background:${n.bg};color:${n.color};border:1px solid ${n.border}">${o}</span>`}function c(){if(window.location.hash!=="#/master/line-sku")return;ChartWrapper.destroyAll();const o=document.getElementById("page-content");o.innerHTML="";const n=document.createElement("div");n.className="page-enter";const l=document.createElement("button");l.className="btn btn-primary",l.innerHTML="+ Tambah Mapping",l.addEventListener("click",()=>s()),TopbarComponent.render("/master/line-sku",[l]);const a=PMCStore.getLinePerSku(),r=[...new Set(a.map(g=>g.line))].sort(),k=[...new Set(a.map(g=>g.skuId))],h=document.createElement("div");h.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-bottom:20px;",h.appendChild(StatCardComponent.create({icon:"🔗",label:"Total Mapping",value:a.length})),h.appendChild(StatCardComponent.create({icon:"🏭",label:"Total Line",value:r.length})),h.appendChild(StatCardComponent.create({icon:"📦",label:"SKU Terpetakan",value:k.length})),n.appendChild(h);const p=document.createElement("div");p.className="toolbar";const d=document.createElement("div");d.className="search-input",d.innerHTML='<span class="icon"></span>';const x=document.createElement("input");x.placeholder="Cari SKU...",x.value=e,x.addEventListener("input",g=>{e=g.target.value,B=1,c()}),d.appendChild(x),p.appendChild(d);const E=document.createElement("select");if(E.className="filter-select",E.innerHTML='<option value="">Semua Line</option>',r.forEach(g=>{E.innerHTML+=`<option value="${g}" ${S===g?"selected":""}>${g}</option>`}),E.addEventListener("change",g=>{S=g.target.value,B=1,c()}),p.appendChild(E),P.size>0){const g=document.createElement("button");g.className="btn btn-danger btn-sm",g.style.marginLeft="auto",g.innerHTML=`🗑 Hapus ${P.size} Terpilih`,g.addEventListener("click",()=>{confirm(`Yakin hapus ${P.size} mapping terpilih?`)&&(P.forEach(L=>{const H=L.split("||");PMCStore.deleteLinePerSku(H[0],H[1])}),P.clear(),ToastComponent.show("Mapping terpilih berhasil dihapus","success"),c())}),p.appendChild(g)}n.appendChild(p);let b=a.filter(g=>{const L=PMCStore.getSKU(g.skuId),H=L?L.name:"",A=L?L.code:g.skuId,M=!e||A.toLowerCase().includes(e.toLowerCase())||H.toLowerCase().includes(e.toLowerCase()),O=!S||g.line===S;return M&&O});const v=b.length,m=b.slice((B-1)*T,B*T),f=document.createElement("div");f.className="section",f.appendChild(DataTableComponent.create({columns:[{width:"40px",align:"center",labelHtml:'<input type="checkbox" id="selectAllCb" title="Pilih Semua di Halaman">',render:(g,L)=>{const H=`${L.skuId}||${L.line}`;return`<input type="checkbox" class="rowCb" data-key="${H}" ${P.has(H)?"checked":""}>`}},{key:"skuId",label:"Kode SKU",render:g=>{const L=PMCStore.getSKU(g);return L?`<strong>${L.code}</strong>`:`<span style="color:var(--danger)">${g} ⚠️</span>`}},{key:"skuId",label:"Nama SKU",render:g=>{const L=PMCStore.getSKU(g);return L?L.name:"-"}},{key:"line",label:"Production Line",align:"center",render:g=>y(g)}],data:m,actions:[{icon:"🗑",label:"Hapus",onClick:g=>{confirm(`Hapus mapping ${g.skuId} → ${g.line}?`)&&(PMCStore.deleteLinePerSku(g.skuId,g.line),ToastComponent.show("Mapping berhasil dihapus","success"),c())}}]})),n.appendChild(f),setTimeout(()=>{const g=document.getElementById("selectAllCb");if(g){const H=m.length>0&&m.every(A=>P.has(`${A.skuId}||${A.line}`));g.checked=H,g.addEventListener("change",A=>{const M=A.target.checked;m.forEach(O=>{const j=`${O.skuId}||${O.line}`;M?P.add(j):P.delete(j)}),c()})}document.querySelectorAll(".rowCb").forEach(H=>{H.addEventListener("change",A=>{const M=A.target.getAttribute("data-key");A.target.checked?P.add(M):P.delete(M),c()})})},0),n.appendChild(PaginationComponent.create({totalItems:v,perPage:T,currentPage:B,onChange:g=>{B=g,c()}}));const i=document.createElement("div");i.className="divider",n.appendChild(i);const t=document.createElement("div");t.className="section";const w=document.createElement("div");w.className="section-header",w.innerHTML='<h3 class="section-title">🏭 Ringkasan per Line</h3>',t.appendChild(w);const C=r.map(g=>{const L=PMCStore.getSkusForLine(g),H=L.map(A=>{const M=PMCStore.getSKU(A);return M?M.name:A});return{line:g,count:L.length,skus:H.join(", ")}});t.appendChild(DataTableComponent.create({columns:[{key:"line",label:"Line",render:g=>y(g)},{key:"count",label:"Jumlah SKU",align:"center",render:g=>`<strong>${g}</strong>`},{key:"skus",label:"SKU yang Diproduksi",render:g=>`<span style="font-size:0.85rem;color:var(--text-secondary)">${g}</span>`}],data:C})),n.appendChild(t),o.appendChild(n)}function s(){const o=document.createElement("div"),n=PMCStore.skuList.map(r=>`<option value="${r.id}">${r.code} — ${r.name}</option>`).join(""),l=Array.from({length:25},(r,k)=>String.fromCharCode(65+k));l.push("Produksi");const a=l.map(r=>`<option value="${r}">${r}</option>`).join("");o.innerHTML=`
      <div class="form-group">
        <label class="form-label">SKU</label>
        <select class="form-input" id="lps-sku">${n}</select>
      </div>
      <div class="form-group">
        <label class="form-label">Production Line</label>
        <select class="form-input" id="lps-line">${a}</select>
      </div>
      <div class="form-group">
        <label class="form-label" style="font-size:0.8rem;color:var(--text-secondary)">Atau ketik line baru:</label>
        <input class="form-input" id="lps-line-custom" placeholder="Contoh: Z" />
      </div>
    `,ModalComponent.open({title:"Tambah Mapping Line per SKU",body:o,onSave:()=>{const r=document.getElementById("lps-sku").value,h=document.getElementById("lps-line-custom").value.trim()||document.getElementById("lps-line").value;if(!r||!h){ToastComponent.show("SKU dan Line wajib diisi","error");return}if(!PMCStore.addLinePerSku(r,h)){ToastComponent.show("Mapping ini sudah ada!","error");return}ToastComponent.show("Mapping berhasil ditambahkan","success"),ModalComponent.close(),c()}})}return{render:c}})();window.MasterLineSKUPage=Xe;const Ye=(()=>{let e="",S=1;const B=10;let T=!1;function P(){if(window.location.hash!=="#/master/supplier")return;T||(PMCStore.on("supplierChanged",()=>{window.location.hash==="#/master/supplier"&&P()}),T=!0),ChartWrapper.destroyAll();const y=document.getElementById("page-content");y.innerHTML="";const c=document.createElement("div");c.className="page-enter";const s=document.createElement("button");s.className="btn btn-primary",s.innerHTML="+ Tambah Supplier",s.addEventListener("click",()=>I()),TopbarComponent.render("/master/supplier",[s]);const o=document.createElement("div");o.className="toolbar";const n=document.createElement("div");n.className="search-input",n.innerHTML='<span class="icon">🔍</span>';const l=document.createElement("input");l.placeholder="Cari supplier...",l.value=e,l.addEventListener("input",d=>{e=d.target.value,S=1,P()}),n.appendChild(l),o.appendChild(n),c.appendChild(o);let a=PMCStore.supplierList.filter(d=>{if(!e)return!0;const x=e.toLowerCase();return d.code.toLowerCase().includes(x)||d.name.toLowerCase().includes(x)||(d.contact||"").toLowerCase().includes(x)});const r=a.length,k=a.slice((S-1)*B,S*B),h=document.createElement("div");h.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:20px;",h.appendChild(StatCardComponent.create({icon:"",label:"Total Supplier",value:PMCStore.supplierList.length,sub:"Supplier terdaftar",color:"rgba(108, 92, 231, 0.12)"})),c.appendChild(h);const p=document.createElement("div");p.className="section",p.appendChild(DataTableComponent.create({columns:[{key:"code",label:"Kode Supplier"},{key:"name",label:"Nama Supplier"},{key:"contact",label:"Kontak",render:d=>d||'<span style="color:var(--text-muted)">-</span>'},{key:"address",label:"Alamat",render:d=>d||'<span style="color:var(--text-muted)">-</span>'}],data:k,actions:[{icon:"✏️",label:"Edit",onClick:d=>I(d)},{icon:"🗑",label:"Hapus",onClick:d=>{confirm(`Hapus supplier ${d.name}?`)&&(PMCStore.deleteSupplier(d.id),ToastComponent.show("Supplier berhasil dihapus","success"),P())}}]})),c.appendChild(p),c.appendChild(PaginationComponent.create({totalItems:r,perPage:B,currentPage:S,onChange:d=>{S=d,P()}})),y.appendChild(c)}function I(y){const c=!!y,s=document.createElement("div");s.innerHTML=`
      <div class="form-group">
        <label class="form-label">Kode Supplier</label>
        <input class="form-input" id="sup-code" value="${(y==null?void 0:y.code)||""}" placeholder="Contoh: SUP001" />
      </div>
      <div class="form-group">
        <label class="form-label">Nama Supplier</label>
        <input class="form-input" id="sup-name" value="${(y==null?void 0:y.name)||""}" placeholder="Contoh: PT. Sumber Jaya" />
      </div>
      <div class="form-group">
        <label class="form-label">Kontak (Telp/Email)</label>
        <input class="form-input" id="sup-contact" value="${(y==null?void 0:y.contact)||""}" placeholder="Contoh: 08123456789" />
      </div>
      <div class="form-group">
        <label class="form-label">Alamat</label>
        <input class="form-input" id="sup-address" value="${(y==null?void 0:y.address)||""}" placeholder="Contoh: Jl. Industri No. 10" />
      </div>
    `,ModalComponent.open({title:c?"Edit Supplier":"Tambah Supplier Baru",body:s,onSave:()=>{const o=document.getElementById("sup-code").value.trim(),n=document.getElementById("sup-name").value.trim(),l=document.getElementById("sup-contact").value.trim(),a=document.getElementById("sup-address").value.trim();if(!o||!n){ToastComponent.show("Kode dan Nama wajib diisi","error");return}if(c)PMCStore.updateSupplier(y.id,{code:o,name:n,contact:l,address:a}),ToastComponent.show("Supplier berhasil diperbarui","success");else{if(PMCStore.supplierList.find(r=>r.code===o)){ToastComponent.show("Kode Supplier sudah ada","error");return}PMCStore.addSupplier({code:o,name:n,contact:l,address:a}),ToastComponent.show("Supplier berhasil ditambahkan","success")}ModalComponent.close(),P()}})}return{render:P}})();window.MasterSupplierPage=Ye;const Ve=(()=>{const e=`http://${window.location.hostname}:3000/api`;let S=[],B="",T=1;const P=10;let I=new Set,y=[],c=[];async function s(){try{const E=await PMCStore.safeFetch(`${e}/master/kamus-opname`);E.ok&&(S=await E.json())}catch(E){console.error("Failed to load kamus opname:",E)}n()}function o(){window.location.hash==="#/master/kamus-opname"&&(ChartWrapper.destroyAll(),I.clear(),y=[],c=[],s())}function n(){const E=document.getElementById("page-content");E.innerHTML="";const b=document.createElement("div");b.className="page-enter";const v=document.createElement("button");v.className="btn btn-primary",v.innerHTML="+ Tambah Material",v.addEventListener("click",()=>x()),TopbarComponent.render("/master/kamus-opname",[v]);const m=document.createElement("div");m.className="section",m.style.marginBottom="var(--sp-6)";const f=document.createElement("div");f.style.cssText="display:flex; align-items:center; justify-content:space-between; margin-bottom:var(--sp-3);",f.innerHTML=`
      <div style="display:flex; align-items:center; gap:var(--sp-3);">
        <span class="badge badge-accent" style="font-size:0.8rem; padding:4px 12px;">Import</span>
        <span style="color:var(--text-secondary); font-size:var(--fs-sm);">Upload data Kamus Opname dari file Excel (.xlsx / .xls)</span>
      </div>
    `,m.appendChild(f),m.appendChild(DragDropComponent.create({onFile:(K,Q)=>l(K)}));const i=document.createElement("div");if(i.style.cssText="margin-top:var(--sp-3); padding:var(--sp-3) var(--sp-4); background:rgba(99,102,241,0.08); border-radius:var(--radius-md); border:1px dashed rgba(99,102,241,0.3);",i.innerHTML=`
      <div style="display:flex; align-items:flex-start; gap:var(--sp-3);">
        <span style="font-size:1.2rem;"></span>
        <div style="font-size:0.85rem; color:var(--text-secondary); line-height:1.6;">
          <strong style="color:var(--text-primary);">Format Kolom Excel:</strong><br>
          File Excel harus memiliki header kolom sebagai berikut (urutan bebas):<br>
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">NAMA MATERIAL</code> &nbsp;
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">KODE ORACLE</code> &nbsp;
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">BERAT ROLL UTUH / SACHET</code> &nbsp;
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">BERAT CORE/BOX</code> &nbsp;
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">JUMLAH SACHET / ROLL</code>
          <br><button id="btn-download-template" class="btn btn-sm btn-secondary" style="margin-top:var(--sp-2); font-size:0.78rem; padding:4px 12px;">📄 Download Template Excel</button>
        </div>
      </div>
    `,m.appendChild(i),b.appendChild(m),y.length>0||c.length>0){const K=document.createElement("div");if(K.className="section",K.style.marginBottom="var(--sp-6)",c.length>0){const Q=document.createElement("div");Q.style.cssText="margin-bottom:var(--sp-4);",Q.innerHTML=`<div style="font-weight:700; margin-bottom:var(--sp-2); color:var(--warning);">⚠️ Peringatan Import (${c.length})</div>`,c.forEach(ee=>{const U=document.createElement("div");U.className=`alert alert-${ee.type}`,U.style.cssText="padding:var(--sp-2) var(--sp-3); margin-bottom:var(--sp-1); font-size:0.85rem;",U.innerHTML=`<span>${ee.type==="error"?"❌":"⚠️"}</span> ${ee.message}`,Q.appendChild(U)}),K.appendChild(Q)}if(y.length>0){const Q=document.createElement("div");Q.style.cssText="display:flex; align-items:center; justify-content:space-between; margin-bottom:var(--sp-3);",Q.innerHTML=`
          <div style="display:flex; align-items:center; gap:var(--sp-2);">
            <span style="font-size:1rem;"></span>
            <strong>Preview Data Import (${y.length} baris)</strong>
          </div>
        `;const ee=document.createElement("div");ee.style.cssText="display:flex; gap:var(--sp-2);";const U=document.createElement("button");U.className="btn btn-secondary btn-sm",U.innerHTML="✕ Batal Import",U.addEventListener("click",()=>{y=[],c=[],n()}),ee.appendChild(U);const X=document.createElement("button");X.className="btn btn-primary btn-sm",X.id="btn-save-import",X.innerHTML=`💾 Simpan ${y.length} Data ke Database`,X.addEventListener("click",r),ee.appendChild(X),Q.appendChild(ee),K.appendChild(Q);const _=document.createElement("div");_.className="table-container",_.style.maxHeight="400px",_.style.overflowY="auto";let Z=`
          <table class="data-table" style="font-size:0.85rem;">
            <thead>
              <tr>
                <th style="width:40px; text-align:center;">#</th>
                <th>Nama Material</th>
                <th>Kode Oracle</th>
                <th style="text-align:right;">Berat Roll Utuh / Sachet</th>
                <th style="text-align:right;">Berat Core / Box</th>
                <th style="text-align:right;">Jumlah Sachet / Roll</th>
                <th style="width:60px; text-align:center;">Aksi</th>
              </tr>
            </thead>
            <tbody>
        `;y.forEach((te,u)=>{Z+=`
            <tr>
              <td style="text-align:center; color:var(--text-muted);">${u+1}</td>
              <td style="font-weight:600;">${te.materialName||"-"}</td>
              <td><span class="badge badge-accent">${te.oracleCode||"-"}</span></td>
              <td style="text-align:right; font-family:monospace;">${te.beratRollUtuh!=null?parseFloat(te.beratRollUtuh).toLocaleString("id-ID"):"-"}</td>
              <td style="text-align:right; font-family:monospace;">${te.beratCore!=null?parseFloat(te.beratCore).toLocaleString("id-ID"):"-"}</td>
              <td style="text-align:right; font-family:monospace;">${te.jumlahSachet!=null?te.jumlahSachet.toLocaleString("id-ID"):"-"}</td>
              <td style="text-align:center;">
                <button class="btn-icon sm btn-ghost btn-remove-import" data-idx="${u}" title="Hapus baris">✕</button>
              </td>
            </tr>
          `}),Z+="</tbody></table>",_.innerHTML=Z,K.appendChild(_)}b.appendChild(K)}const t=document.createElement("div");t.className="divider",t.style.margin="var(--sp-2) 0",b.appendChild(t);const w=document.createElement("div");w.className="toolbar";const C=document.createElement("div");C.className="search-input",C.innerHTML='<span class="icon">🔍</span>';const g=document.createElement("input");g.placeholder="Cari material / kode oracle...",g.value=B,g.addEventListener("input",K=>{B=K.target.value,T=1,n()}),C.appendChild(g),w.appendChild(C);const L=document.createElement("button");L.className="btn btn-danger",L.id="btn-bulk-delete",L.innerHTML="🗑 Hapus Terpilih",L.style.display="none",L.addEventListener("click",d),w.appendChild(L),b.appendChild(w);let H=S.filter(K=>{if(!B)return!0;const Q=B.toLowerCase();return(K.materialName||"").toLowerCase().includes(Q)||(K.oracleCode||"").toLowerCase().includes(Q)});const A=H.length,M=H.slice((T-1)*P,T*P),O=document.createElement("div");O.className="section";const j=document.createElement("div");j.className="section-header",j.style.marginBottom="var(--sp-3)",j.innerHTML=`<h3 class="section-title">📖 Data Kamus Opname (${A} material)</h3>`,O.appendChild(j);const R=document.createElement("div");R.className="table-container";const J=document.createElement("table");J.className="data-table";const W=document.createElement("thead");W.innerHTML=`
      <tr>
        <th style="width:40px; text-align:center;">
          <input type="checkbox" id="select-all-kamus" title="Centang Semua" style="cursor:pointer; width:18px; height:18px; accent-color: var(--primary);" />
        </th>
        <th>Nama Material</th>
        <th>Kode Oracle</th>
        <th style="text-align:right;">Berat Roll Utuh / Sachet</th>
        <th style="text-align:right;">Berat Core / Box</th>
        <th style="text-align:right;">Jumlah Sachet / Roll</th>
        <th style="width:100px; text-align:center;">AKSI</th>
      </tr>
    `,J.appendChild(W);const G=document.createElement("tbody");if(M.length===0){const K=document.createElement("tr"),Q=document.createElement("td");Q.colSpan=7,Q.innerHTML=`
        <div style="display:flex; flex-direction:column; align-items:center; gap:var(--sp-2); color:var(--text-muted); padding:var(--sp-10);">
          <div style="font-size:2rem; filter:drop-shadow(0 0 10px rgba(255,255,255,0.1));">📭</div>
          <div style="font-size:var(--fs-xs); font-weight:700; letter-spacing:0.05em;">BELUM ADA DATA KAMUS OPNAME</div>
        </div>
      `,K.appendChild(Q),G.appendChild(K)}else M.forEach(K=>{const Q=document.createElement("tr"),ee=I.has(K.id);Q.innerHTML=`
          <td style="text-align:center;">
            <input type="checkbox" class="kamus-checkbox" data-id="${K.id}" ${ee?"checked":""} style="cursor:pointer; width:18px; height:18px; accent-color: var(--primary);" />
          </td>
          <td style="font-weight:600;">${K.materialName||"-"}</td>
          <td><span class="badge badge-accent">${K.oracleCode||"-"}</span></td>
          <td style="text-align:right; font-family:monospace;">${K.beratRollUtuh!=null?parseFloat(K.beratRollUtuh).toLocaleString("id-ID"):"-"}</td>
          <td style="text-align:right; font-family:monospace;">${K.beratCore!=null?parseFloat(K.beratCore).toLocaleString("id-ID"):"-"}</td>
          <td style="text-align:right; font-family:monospace;">${K.jumlahSachet!=null?K.jumlahSachet.toLocaleString("id-ID"):"-"}</td>
          <td style="text-align:center;">
            <div class="table-actions" style="justify-content:center;">
              <button class="btn-icon sm btn-ghost btn-edit-kamus" data-id="${K.id}" title="Edit">✏️</button>
              <button class="btn-icon sm btn-ghost btn-delete-kamus" data-id="${K.id}" title="Hapus">🗑</button>
            </div>
          </td>
        `,G.appendChild(Q)});J.appendChild(G),R.appendChild(J),O.appendChild(R),b.appendChild(O),b.appendChild(PaginationComponent.create({totalItems:A,perPage:P,currentPage:T,onChange:K=>{T=K,n()}})),E.appendChild(b),setTimeout(()=>{const K=document.getElementById("btn-download-template");K&&K.addEventListener("click",k);const Q=document.getElementById("select-all-kamus");Q&&Q.addEventListener("change",ee=>{const U=ee.target.checked;document.querySelectorAll(".kamus-checkbox").forEach(X=>{X.checked=U;const _=X.getAttribute("data-id");U?I.add(_):I.delete(_)}),h()}),document.querySelectorAll(".kamus-checkbox").forEach(ee=>{ee.addEventListener("change",U=>{const X=U.target.getAttribute("data-id");U.target.checked?I.add(X):I.delete(X);const Z=[...document.querySelectorAll(".kamus-checkbox")].every(u=>u.checked),te=document.getElementById("select-all-kamus");te&&(te.checked=Z),h()})}),document.querySelectorAll(".btn-edit-kamus").forEach(ee=>{ee.addEventListener("click",U=>{const X=U.currentTarget.getAttribute("data-id"),_=S.find(Z=>Z.id===X);_&&x(_)})}),document.querySelectorAll(".btn-delete-kamus").forEach(ee=>{ee.addEventListener("click",U=>{const X=U.currentTarget.getAttribute("data-id"),_=S.find(Z=>Z.id===X);_&&confirm(`Hapus material "${_.materialName}" dari Kamus Opname?`)&&p(X)})}),document.querySelectorAll(".btn-remove-import").forEach(ee=>{ee.addEventListener("click",U=>{const X=parseInt(U.currentTarget.getAttribute("data-idx"),10);y.splice(X,1),n()})}),h()},0)}function l(E,b){if(c=[],y=[],!E||E.length===0){c.push({type:"error",message:"File tidak berisi data. Pastikan ada header dan baris data di sheet pertama."}),n();return}const v=Object.keys(E[0]||{}),m={materialName:a(v,["nama material","material","nama","material name","name"]),oracleCode:a(v,["kode oracle","oracle code","oracle","kode","code"]),beratRollUtuh:a(v,["berat roll utuh","berat roll","berat sachet","berat roll utuh / sachet","berat roll/sachet","roll utuh","sachet"]),beratCore:a(v,["berat core","berat box","berat core/box","berat core / box","core","box"]),jumlahSachet:a(v,["jumlah sachet","jumlah roll","jumlah sachet / roll","jumlah sachet/roll","sachet/roll","sachet / roll","qty sachet"])};if(!m.materialName){c.push({type:"error",message:`Kolom "NAMA MATERIAL" tidak ditemukan. Header yang tersedia: ${v.join(", ")}`}),n();return}E.forEach((f,i)=>{const t=String(f[m.materialName]||"").trim(),w=m.oracleCode?String(f[m.oracleCode]||"").trim():"",C=m.beratRollUtuh?f[m.beratRollUtuh]:null,g=m.beratCore?f[m.beratCore]:null,L=m.jumlahSachet?f[m.jumlahSachet]:null;if(!t){c.push({type:"warning",message:`Baris ${i+1}: Nama Material kosong, baris dilewati.`});return}const H=C!=null&&C!==""?parseFloat(C):null,A=g!=null&&g!==""?parseFloat(g):null,M=L!=null&&L!==""?parseInt(L,10):null;H!==null&&isNaN(H)&&c.push({type:"warning",message:`Baris ${i+1}: Berat Roll Utuh "${C}" bukan angka valid.`}),A!==null&&isNaN(A)&&c.push({type:"warning",message:`Baris ${i+1}: Berat Core "${g}" bukan angka valid.`}),y.push({materialName:t,oracleCode:w||null,beratRollUtuh:H!==null&&!isNaN(H)?H:null,beratCore:A!==null&&!isNaN(A)?A:null,jumlahSachet:M!==null&&!isNaN(M)?M:null})}),y.length===0&&c.push({type:"error",message:"Tidak ada data valid yang ditemukan di file."}),n()}function a(E,b){for(const v of E){const m=v.toLowerCase().trim();for(const f of b)if(m===f||m.includes(f))return v}return null}async function r(){if(y.length===0)return;const E=document.getElementById("btn-save-import");E&&(E.disabled=!0,E.innerHTML="⏳ Menyimpan...");let b=0,v=0;const m=5;for(let f=0;f<y.length;f+=m){const i=y.slice(f,f+m);(await Promise.allSettled(i.map(w=>PMCStore.safeFetch(`${e}/master/kamus-opname`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(w)})))).forEach(w=>{w.status==="fulfilled"&&w.value.ok?b++:v++})}y=[],c=[],v>0?ToastComponent.show(`${b} data berhasil disimpan, ${v} gagal.`,"warning"):ToastComponent.show(`✅ ${b} data berhasil diimport ke Kamus Opname!`,"success"),await s()}function k(){try{const E=[{"NAMA MATERIAL":"Contoh: FILM OPP ABC 250G","KODE ORACLE":"MAT-001","BERAT ROLL UTUH / SACHET":1500,"BERAT CORE/BOX":250,"JUMLAH SACHET / ROLL":12},{"NAMA MATERIAL":"Contoh: KARTON BOX ABC 10x12","KODE ORACLE":"MAT-002","BERAT ROLL UTUH / SACHET":"","BERAT CORE/BOX":350,"JUMLAH SACHET / ROLL":""}],b=XLSX.utils.json_to_sheet(E);b["!cols"]=[{wch:35},{wch:16},{wch:26},{wch:18},{wch:24}];const v=XLSX.utils.book_new();XLSX.utils.book_append_sheet(v,b,"Kamus Opname"),XLSX.writeFile(v,"Template_Kamus_Opname.xlsx"),ToastComponent.show("Template Excel berhasil didownload.","success")}catch(E){ToastComponent.show("Gagal generate template: "+E.message,"danger")}}function h(){const E=document.getElementById("btn-bulk-delete");E&&(I.size>0?(E.style.display="inline-flex",E.innerHTML=`🗑 Hapus Terpilih (${I.size})`):E.style.display="none")}async function p(E){try{(await PMCStore.safeFetch(`${e}/master/kamus-opname/${E}`,{method:"DELETE"})).ok?(ToastComponent.show("Material berhasil dihapus dari Kamus Opname.","success"),I.delete(E),await s()):ToastComponent.show("Gagal menghapus material.","danger")}catch(b){ToastComponent.show("Error: "+b.message,"danger")}}async function d(){if(I.size!==0&&confirm(`Hapus ${I.size} material yang dipilih dari Kamus Opname?`))try{const E=await PMCStore.safeFetch(`${e}/master/kamus-opname/delete-multiple`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({ids:[...I]})});if(E.ok){const b=await E.json();ToastComponent.show(b.message||`${I.size} material berhasil dihapus.`,"success"),I.clear(),await s()}else ToastComponent.show("Gagal menghapus data.","danger")}catch(E){ToastComponent.show("Error: "+E.message,"danger")}}function x(E){const b=!!E,v=document.createElement("div");v.innerHTML=`
      <div class="form-group">
        <label class="form-label">Nama Material</label>
        <input class="form-input" id="kamus-material-name" value="${(E==null?void 0:E.materialName)||""}" placeholder="Contoh: FILM OPP ABC 250G" />
      </div>
      <div class="form-group">
        <label class="form-label">Kode Oracle</label>
        <input class="form-input" id="kamus-oracle-code" value="${(E==null?void 0:E.oracleCode)||""}" placeholder="Contoh: MAT-001" />
      </div>
      <div class="form-group">
        <label class="form-label">Berat Roll Utuh / Sachet (kg)</label>
        <input class="form-input" id="kamus-berat-roll" type="number" step="0.0001" value="${(E==null?void 0:E.beratRollUtuh)!=null?parseFloat(E.beratRollUtuh):""}" placeholder="Contoh: 1.5" />
      </div>
      <div class="form-group">
        <label class="form-label">Berat Core / Box (kg)</label>
        <input class="form-input" id="kamus-berat-core" type="number" step="0.0001" value="${(E==null?void 0:E.beratCore)!=null?parseFloat(E.beratCore):""}" placeholder="Contoh: 0.25" />
      </div>
      <div class="form-group">
        <label class="form-label">Jumlah Sachet / Roll</label>
        <input class="form-input" id="kamus-jumlah-sachet" type="number" step="1" value="${(E==null?void 0:E.jumlahSachet)||""}" placeholder="Contoh: 12" />
      </div>
    `,ModalComponent.open({title:b?"Edit Kamus Opname":"Tambah Material Kamus Opname",body:v,onSave:async()=>{const m=document.getElementById("kamus-material-name").value.trim(),f=document.getElementById("kamus-oracle-code").value.trim(),i=document.getElementById("kamus-berat-roll").value,t=document.getElementById("kamus-berat-core").value,w=document.getElementById("kamus-jumlah-sachet").value;if(!m){ToastComponent.show("Nama Material wajib diisi.","error");return}const C={materialName:m,oracleCode:f||null,beratRollUtuh:i?parseFloat(i):null,beratCore:t?parseFloat(t):null,jumlahSachet:w?parseInt(w,10):null};try{let g;if(b?(g=await PMCStore.safeFetch(`${e}/master/kamus-opname/${E.id}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(C)}),ToastComponent.show("Memperbarui data Kamus Opname...","info")):(g=await PMCStore.safeFetch(`${e}/master/kamus-opname`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(C)}),ToastComponent.show("Menyimpan material baru ke Kamus Opname...","info")),g.ok)ToastComponent.show(b?"Data berhasil diperbarui!":"Material berhasil ditambahkan!","success"),ModalComponent.close(),await s();else{const L=await g.json().catch(()=>({}));ToastComponent.show("Gagal: "+(L.message||"Server error"),"danger")}}catch(g){ToastComponent.show("Error: "+g.message,"danger")}}})}return{render:o}})();window.MasterKamusOpnamePage=Ve;const Ze=(()=>{let e=[],S=[],B=new Date().toISOString().split("T")[0];function T(){if(window.location.hash!=="#/schedule")return;ChartWrapper.destroyAll();const s=document.getElementById("page-content");s.innerHTML="";const o=document.createElement("div");o.className="page-enter",TopbarComponent.render("/schedule");const n=document.createElement("div");n.style.cssText="display:flex;align-items:center;gap:8px;margin-bottom:20px;",n.innerHTML=`
      <span class="badge badge-accent" style="font-size:0.8rem;padding:4px 12px;">Step 1</span>
      <span style="color:var(--text-secondary);font-size:var(--fs-sm);">Upload jadwal produksi dan validasi data</span>
    `,o.appendChild(n);const l=document.createElement("div");l.className="section",l.appendChild(DragDropComponent.create({onFile:(E,b)=>y(E)}));const a=document.createElement("div");a.style.cssText="margin-top:var(--sp-3); padding:var(--sp-3) var(--sp-4); background:rgba(99,102,241,0.08); border-radius:var(--radius-md); border:1px dashed rgba(99,102,241,0.3);",a.innerHTML=`
      <div style="display:flex; align-items:flex-start; gap:var(--sp-3);">
        <span style="font-size:1.2rem;"></span>
        <div style="font-size:0.85rem; color:var(--text-secondary); line-height:1.6;">
          <strong style="color:var(--text-primary);">Format Kolom Excel:</strong><br>
          File Excel harus memiliki header kolom sebagai berikut (urutan bebas):<br>
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">TANGGAL</code> &nbsp;
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">LINE</code> &nbsp;
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">SKU</code> &nbsp;
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">SH1</code> &nbsp;
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">SH2</code> &nbsp;
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">SH3</code>
          <br><button id="btn-download-schedule-template" class="btn btn-sm btn-secondary" style="margin-top:var(--sp-2); font-size:0.78rem; padding:4px 12px;">📄 Download Template Excel</button>
        </div>
      </div>
    `,l.appendChild(a),o.appendChild(l);const r=document.createElement("div");r.className="divider-text",r.textContent="Atau Input Manual",o.appendChild(r);const k=document.createElement("div");k.className="import-manual-row",k.innerHTML=`
      <div class="form-group">
        <label class="form-label">Tanggal</label>
        <input class="form-input" type="date" id="manual-date" value="${B}" />
      </div>
      <div class="form-group">
        <label class="form-label">Line</label>
        <select class="form-input" id="manual-line">
          ${Array.from({length:25},(E,b)=>String.fromCharCode(65+b)).map(E=>`<option>${E}</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">SKU</label>
        <select class="form-input" id="manual-sku">
          ${PMCStore.skuList.map(E=>`<option value="${E.code}">${E.code} — ${E.name}</option>`).join("")}
        </select>
      </div>
    `,o.appendChild(k);const h=document.createElement("div");if(h.className="import-manual-row",h.innerHTML=`
      <div class="form-group">
        <label class="form-label">Target SH1</label>
        <input class="form-input" type="number" id="manual-sh1" placeholder="0" />
      </div>
      <div class="form-group">
        <label class="form-label">Target SH2</label>
        <input class="form-input" type="number" id="manual-sh2" placeholder="0" />
      </div>
      <div class="form-group">
        <label class="form-label">Target SH3</label>
        <input class="form-input" type="number" id="manual-sh3" placeholder="0" />
      </div>
      <div class="form-group" style="display:flex;align-items:flex-end;">
        <button class="btn btn-secondary" id="manual-add-btn">+ Tambah</button>
      </div>
    `,o.appendChild(h),S.length>0){const E=document.createElement("div");E.className="validation-panel section",E.innerHTML=`<div class="validation-panel-header">⚠️ Validation Alerts (${S.length})</div>`,S.forEach(b=>{const v=document.createElement("div");v.className=`alert alert-${b.type}`,v.innerHTML=`<span class="alert-icon">${b.type==="error"?"❌":"⚠️"}</span><span>${b.message}</span>`,E.appendChild(v)}),o.appendChild(E)}const p=PMCStore.schedules.filter(E=>!0);if(p.length>0||e.length>0){const E=document.createElement("div");E.className="section";const b=document.createElement("div");b.className="section-header",b.innerHTML='<h3 class="section-title">Mapping Table Preview</h3>',E.appendChild(b);const v=document.createElement("div");v.style.display="flex",v.style.gap="12px",v.style.alignItems="center",v.style.marginBottom="var(--sp-4)";const m=document.createElement("label");m.style.display="flex",m.style.alignItems="center",m.style.gap="6px",m.style.cursor="pointer",m.style.fontWeight="600",m.innerHTML='<input type="checkbox" id="select-all-cb" /> Pilih Semua';const f=document.createElement("button");f.className="btn btn-danger btn-sm",f.id="bulk-delete-btn",f.innerHTML="🗑️ Hapus Terpilih",v.appendChild(m),v.appendChild(f),E.appendChild(v);const i=e.length>0?e:p;E.appendChild(DataTableComponent.create({columns:[{key:"_idx",label:"",width:"40px",align:"center",render:(t,w,C)=>`<input type="checkbox" class="row-cb" data-idx="${C}" />`},{key:"date",label:"Tanggal",render:t=>PMCStore.formatDate(t)},{key:"line",label:"Line"},{key:"skuId",label:"SKU",render:t=>{const w=PMCStore.getSKU(t);return w?`${w.code}`:`<span style="color:var(--danger)">${t} ⚠️</span>`}},{key:"sh1",label:"SH1",align:"right",editable:!0,type:"number"},{key:"sh2",label:"SH2",align:"right",editable:!0,type:"number"},{key:"sh3",label:"SH3",align:"right",editable:!0,type:"number"},{key:"total",label:"Total",align:"right",render:(t,w)=>`<strong>${PMCStore.formatNumber((w.sh1||0)+(w.sh2||0)+(w.sh3||0))}</strong>`}],data:i,editable:!0,onCellEdit:(t,w,C)=>{e.length>0?e[t][w]=C:PMCStore.updateScheduleCell(t,w,C),T()},footer:i.length>0?[{value:"TOTAL",colspan:4},{value:PMCStore.formatNumber(i.reduce((t,w)=>t+(w.sh1||0),0)),align:"right"},{value:PMCStore.formatNumber(i.reduce((t,w)=>t+(w.sh2||0),0)),align:"right"},{value:PMCStore.formatNumber(i.reduce((t,w)=>t+(w.sh3||0),0)),align:"right"},{value:PMCStore.formatNumber(i.reduce((t,w)=>t+(w.sh1||0)+(w.sh2||0)+(w.sh3||0),0)),align:"right"}]:void 0,actions:[{label:"Hapus",icon:"🗑️",onClick:(t,w)=>{confirm("Yakin ingin menghapus jadwal ini?")&&(e.length>0?e.splice(w,1):t.id?PMCStore.deleteSchedule(t.id):PMCStore.deleteSchedule(w),ToastComponent.show("Jadwal berhasil dihapus","success"),T())}}]})),o.appendChild(E),setTimeout(()=>{const t=document.getElementById("select-all-cb");t&&t.addEventListener("change",C=>{document.querySelectorAll(".row-cb").forEach(g=>g.checked=C.target.checked)});const w=document.getElementById("bulk-delete-btn");w&&w.addEventListener("click",()=>{const C=Array.from(document.querySelectorAll(".row-cb:checked"));if(C.length===0){ToastComponent.show("Pilih minimal 1 data","warning");return}confirm(`Yakin ingin menghapus ${C.length} data terpilih?`)&&(e.length>0?C.map(L=>parseInt(L.getAttribute("data-idx"))).sort((L,H)=>H-L).forEach(L=>e.splice(L,1)):C.forEach(g=>{const L=parseInt(g.getAttribute("data-idx")),H=p[L];H&&H.id?PMCStore.deleteSchedule(H.id):PMCStore.deleteSchedule(L)}),ToastComponent.show(`${C.length} data dihapus`,"success"),T())})},50)}const d=document.createElement("div");d.className="action-bar",d.innerHTML="<div></div>";const x=document.createElement("button");x.className="btn btn-primary btn-lg",x.innerHTML="Simpan & Lanjut ke Step 2",x.addEventListener("click",async()=>{if(e.length>0){x.disabled=!0,x.innerHTML="⏳ Menyimpan...";const E=await PMCStore.addSchedules(e);E.success?(e=[],ToastComponent.show("✅ Data berhasil disimpan ke database!","success"),window.location.hash="/summary"):(x.disabled=!1,x.innerHTML="Simpan & Lanjut ke Step 2",ToastComponent.show("❌ Gagal menyimpan! Pastikan server backend aktif. "+(E.error||""),"error"))}else window.location.hash="/summary"}),d.appendChild(x),o.appendChild(d),s.appendChild(o),setTimeout(()=>{const E=document.getElementById("btn-download-schedule-template");E&&E.addEventListener("click",c);const b=document.getElementById("manual-add-btn");b&&b.addEventListener("click",()=>{const v=document.getElementById("manual-date").value,m=document.getElementById("manual-line").value,f=document.getElementById("manual-sku").value,i=parseInt(document.getElementById("manual-sh1").value)||0,t=parseInt(document.getElementById("manual-sh2").value)||0,w=parseInt(document.getElementById("manual-sh3").value)||0;if(!v||!f){ToastComponent.show("Tanggal dan SKU wajib diisi","error");return}PMCStore.addSchedules([{date:v,line:m,skuId:f,sh1:i,sh2:t,sh3:w,status:"pending"}]),ToastComponent.show("Data berhasil ditambahkan","success"),T()})},50)}function P(s,...o){for(const n of Object.keys(s)){const l=n.trim().toLowerCase();for(const a of o)if(l===a.toLowerCase())return s[n]}}function I(s){if(!s)return null;if(s instanceof Date){if(isNaN(s.getTime()))return null;const o=s.getFullYear(),n=String(s.getMonth()+1).padStart(2,"0"),l=String(s.getDate()).padStart(2,"0");return`${o}-${n}-${l}`}if(typeof s=="number"){const o=new Date(Date.UTC(1899,11,30)),n=new Date(o.getTime()+s*864e5),l=n.getUTCFullYear(),a=String(n.getUTCMonth()+1).padStart(2,"0"),r=String(n.getUTCDate()).padStart(2,"0");return`${l}-${a}-${r}`}if(typeof s=="string"){const o=s.trim(),n=o.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);if(n){const[,r,k,h]=n;return`${h}-${String(k).padStart(2,"0")}-${String(r).padStart(2,"0")}`}const l=o.match(/^(\d{4})-(\d{2})-(\d{2})/);if(l)return`${l[1]}-${l[2]}-${l[3]}`;const a=new Date(o);if(!isNaN(a.getTime())){const r=a.getFullYear(),k=String(a.getMonth()+1).padStart(2,"0"),h=String(a.getDate()).padStart(2,"0");return`${r}-${k}-${h}`}}return null}function y(s){if(S=[],e=[],s.length>0){const o=Object.keys(s[0]);console.log("[Schedule Import] Detected Excel headers:",o)}s.forEach((o,n)=>{const l=P(o,"Tanggal","Date","date","DATE","TGL","TANGGAL"),r=I(l)||B,k=P(o,"Line","line","LINE")||"A",h=P(o,"SKU","sku","Oracle Code","ORACLE CODE","Oracle_Code","Kode SKU","KODE SKU","Kode","KODE"),p=String(h||"").trim(),d=parseInt(P(o,"SH1","sh1","Target SH1","TARGET SH1","Shift 1","SHIFT 1","Shift1")||0),x=parseInt(P(o,"SH2","sh2","Target SH2","TARGET SH2","Shift 2","SHIFT 2","Shift2")||0),E=parseInt(P(o,"SH3","sh3","Target SH3","TARGET SH3","Shift 3","SHIFT 3","Shift3")||0);if(!p){S.push({type:"warning",message:`Row ${n+1}: Kolom SKU kosong`});return}PMCStore.getSKU(p)||S.push({type:"error",message:`Row ${n+1}: SKU "${p}" tidak ditemukan di Master Data`}),d===0&&x===0&&E===0&&S.push({type:"warning",message:`Row ${n+1}: Semua target shift kosong`}),e.push({date:String(r),line:k,skuId:p,sh1:d,sh2:x,sh3:E,status:"pending"})}),T()}function c(){try{const s=new Date().toISOString().split("T")[0],o=new Date(Date.now()+864e5).toISOString().split("T")[0],n=(PMCStore.skuList||[]).slice(0,3),l=[];n.length>0?n.forEach((k,h)=>{l.push({TANGGAL:h===0?s:o,LINE:h%2===0?"A":"B",SKU:k.code,SH1:400+h*50,SH2:350+h*50,SH3:250+h*50})}):l.push({TANGGAL:s,LINE:"A",SKU:"SKU001",SH1:400,SH2:350,SH3:250},{TANGGAL:s,LINE:"B",SKU:"SKU002",SH1:300,SH2:200,SH3:150},{TANGGAL:o,LINE:"A",SKU:"SKU003",SH1:500,SH2:450,SH3:400});const a=XLSX.utils.json_to_sheet(l);a["!cols"]=[{wch:14},{wch:8},{wch:16},{wch:10},{wch:10},{wch:10}];const r=XLSX.utils.book_new();XLSX.utils.book_append_sheet(r,a,"Schedule"),XLSX.writeFile(r,"Template_Schedule_Import.xlsx"),ToastComponent.show("Template Excel berhasil didownload.","success")}catch(s){ToastComponent.show("Gagal generate template: "+s.message,"danger")}}return{render:T}})();window.ScheduleImportPage=Ze;const et=(()=>{let e="";async function S(){if(window.location.hash!=="#/summary")return;ChartWrapper.destroyAll();const T=document.getElementById("page-content");T.innerHTML="";const P=PMCStore.getUniqueDates();!e&&P.length>0&&(e=P[0]);const I=document.createElement("button");I.className="btn btn-secondary",I.innerHTML="⬇ Export Excel",I.addEventListener("click",()=>B()),TopbarComponent.render("/summary",[I]);const y=document.createElement("div");y.className="page-enter";const c=document.createElement("div");c.style.cssText="display:flex;align-items:center;gap:8px;margin-bottom:20px;",c.innerHTML=`
      <span class="badge badge-accent" style="font-size:0.8rem;padding:4px 12px;">Step 2</span>
      <span style="color:var(--text-secondary);font-size:var(--fs-sm);">Ringkasan produksi per shift (auto-aggregated)</span>
    `,y.appendChild(c);const s=document.createElement("div");s.className="toolbar";const o=document.createElement("select");o.className="filter-select",P.forEach(i=>{o.innerHTML+=`<option value="${i}" ${i===e?"selected":""}>${PMCStore.formatDate(i)}</option>`}),o.addEventListener("change",i=>{e=i.target.value,S()});const n=document.createElement("span");if(n.style.cssText="color: var(--text-secondary); font-size: var(--fs-sm);",n.textContent="Tanggal:",s.appendChild(n),s.appendChild(o),y.appendChild(s),!e){y.innerHTML+='<div class="empty-state"><div class="empty-state-icon">📭</div><div class="empty-state-text">Belum ada data jadwal. Import di Step 1 terlebih dahulu.</div></div>',T.appendChild(y);return}const l=PMCStore.getShiftSummary(e),a=l.reduce((i,t)=>i+t.sh1,0),r=l.reduce((i,t)=>i+t.sh2,0),k=l.reduce((i,t)=>i+t.sh3,0),h=a+r+k,p=document.createElement("div");p.className="shift-cards",p.innerHTML=`
      <div class="shift-card sh1">
        <div class="shift-card-label">Shift 1</div>
        <div class="shift-card-value">${PMCStore.formatNumber(a)}</div>
        <div class="shift-card-unit">Box</div>
      </div>
      <div class="shift-card sh2">
        <div class="shift-card-label">Shift 2</div>
        <div class="shift-card-value">${PMCStore.formatNumber(r)}</div>
        <div class="shift-card-unit">Box</div>
      </div>
      <div class="shift-card sh3">
        <div class="shift-card-label">Shift 3</div>
        <div class="shift-card-value">${PMCStore.formatNumber(k)}</div>
        <div class="shift-card-unit">Box</div>
      </div>
    `,y.appendChild(p);const d=document.createElement("div");d.className="total-banner",d.innerHTML=`<span>Total Harian:</span> ${PMCStore.formatNumber(h)} Box`,y.appendChild(d);const x=document.createElement("div");x.className="section",x.appendChild(DataTableComponent.create({columns:[{key:"skuName",label:"SKU"},{key:"sh1",label:"SH1",align:"right",render:i=>PMCStore.formatNumber(i)},{key:"sh2",label:"SH2",align:"right",render:i=>PMCStore.formatNumber(i)},{key:"sh3",label:"SH3",align:"right",render:i=>PMCStore.formatNumber(i)},{key:"total",label:"Total",align:"right",render:i=>`<strong>${PMCStore.formatNumber(i)}</strong>`}],data:l,footer:[{value:"GRAND TOTAL"},{value:PMCStore.formatNumber(a),align:"right"},{value:PMCStore.formatNumber(r),align:"right"},{value:PMCStore.formatNumber(k),align:"right"},{value:PMCStore.formatNumber(h),align:"right"}]})),y.appendChild(x);const b=(await PMCStore.getManualSpbs()).filter(i=>(i.targetDate?i.targetDate.split("T")[0]:i.createdAt?i.createdAt.split("T")[0]:null)===e);if(b.length>0){const i=document.createElement("div");i.className="section",i.style.marginTop="var(--sp-8)";const t=document.createElement("div");t.className="section-header",t.innerHTML='<h3 class="section-title">📋 Ringkasan Permintaan Manual (Tambahan)</h3>',i.appendChild(t);const w=[];b.forEach(C=>{C.items.forEach(g=>{w.push({spbNumber:C.spbNumber,requester:C.requestedBy,material:g.materialName,shift:`SH${C.targetShift||1}`,qty:g.qtyPallets,status:g.status})})}),i.appendChild(DataTableComponent.create({columns:[{key:"spbNumber",label:"No SPB"},{key:"requester",label:"Peminta"},{key:"material",label:"Material"},{key:"shift",label:"Shift",align:"center"},{key:"qty",label:"Qty (Plt)",align:"right",render:C=>`<strong>${C}</strong>`},{key:"status",label:"Status",render:C=>C==="completed"?'<span class="badge badge-success">Selesai</span>':'<span class="badge badge-warning">Proses</span>'}],data:w})),y.appendChild(i)}const v=document.createElement("div");v.className="action-bar";const m=document.createElement("button");m.className="btn btn-secondary",m.innerHTML="Kembali",m.addEventListener("click",()=>{window.location.hash="/schedule"});const f=document.createElement("button");f.className="btn btn-primary btn-lg",f.innerHTML="Lanjut ke Step 3",f.addEventListener("click",()=>{window.location.hash="/materials"}),v.appendChild(m),v.appendChild(f),y.appendChild(v),T.appendChild(y)}function B(){if(!e)return;const T=PMCStore.getShiftSummary(e),P=[["SKU","SH1","SH2","SH3","Total"],...T.map(c=>[c.skuName,c.sh1,c.sh2,c.sh3,c.total])],I=XLSX.utils.aoa_to_sheet(P),y=XLSX.utils.book_new();XLSX.utils.book_append_sheet(y,I,"Shift Summary"),XLSX.writeFile(y,`shift_summary_${e}.xlsx`),ToastComponent.show("File berhasil di-export!","success")}return{render:S}})();window.ShiftSummaryPage=et;const tt=(()=>{let e="",S="grouped";const B=new Set;async function T(){if(window.location.hash!=="#/materials")return;ChartWrapper.destroyAll();const I=document.getElementById("page-content"),y=PMCStore.getUniqueDates();if(!e&&y.length>0){const f=new Date().toISOString().split("T")[0];e=y.includes(f)?f:y[0]}e?I.innerHTML=`
        <div style="display:flex; align-items:center; justify-content:center; height:400px; color:var(--text-muted); flex-direction:column; gap:var(--sp-4);">
          <div class="spinner"></div>
          <p>Menghitung kebutuhan material dari database...</p>
        </div>
      `:I.innerHTML="";const c=document.createElement("button");c.className="btn btn-secondary",c.innerHTML="⬇ Export Excel",c.addEventListener("click",()=>P("all")),TopbarComponent.render("/materials",[c]);const s=document.createElement("div");s.className="page-enter";const o=document.createElement("div");o.style.cssText="display:flex;align-items:center;gap:8px;margin-bottom:20px;",o.innerHTML=`
      <span class="badge badge-accent" style="font-size:0.8rem;padding:4px 12px;">Step 3</span>
      <span style="color:var(--text-secondary);font-size:var(--fs-sm);">Kebutuhan material dihitung otomatis dari BOM × Target Box</span>
    `,s.appendChild(o);const n=document.createElement("div");n.className="material-view-header";const l=document.createElement("div");l.className="toolbar",l.style.marginBottom="0";const a=document.createElement("span");a.style.cssText="color:var(--text-secondary);font-size:var(--fs-sm);",a.textContent="Tanggal:",l.appendChild(a);const r=document.createElement("select");r.className="filter-select",y.forEach(f=>{r.innerHTML+=`<option value="${f}" ${f===e?"selected":""}>${PMCStore.formatDate(f)}</option>`}),r.addEventListener("change",f=>{e=f.target.value,T()}),l.appendChild(r),n.appendChild(l);const k=document.createElement("div");k.className="view-toggle";const h=document.createElement("button");h.className=`view-toggle-btn ${S==="grouped"?"active":""}`,h.textContent="Grouped",h.addEventListener("click",()=>{S="grouped",T()});const p=document.createElement("button");if(p.className=`view-toggle-btn ${S==="persku"?"active":""}`,p.textContent="Per SKU",p.addEventListener("click",()=>{S="persku",T()}),k.appendChild(h),k.appendChild(p),n.appendChild(k),s.appendChild(n),!e){s.innerHTML+='<div class="empty-state"><div class="empty-state-icon">📭</div><div class="empty-state-text">Belum ada data jadwal.</div></div>',I.appendChild(s);return}let d={perSku:[],grouped:[]};try{e&&(d=await PMCStore.getMaterialRequirements(e)||{perSku:[],grouped:[]})}catch(f){console.error("Error fetching material requirements:",f),I.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon"></div>
          <div class="empty-state-text" style="color:var(--danger-color)">Gagal menghitung kebutuhan material: ${f.message}</div>
          <button class="btn btn-secondary mt-3" onclick="window.location.reload()">Coba Lagi</button>
        </div>
      `;return}const{perSku:x,grouped:E}=d;if(e&&(I.innerHTML=""),S==="grouped"){const f=document.createElement("div");f.className="picklist-section section";const i=document.createElement("div");i.className="section-header",i.innerHTML='<h3 class="section-title">List Kebutuhan Bahan/hari</h3>',f.appendChild(i);const t=document.createElement("div");t.className="table-container";const w=document.createElement("table");w.className="data-table",w.innerHTML=`
        <thead>
          <tr>
            <th>Material</th>
            <th style="text-align:center">UOM</th>
            <th style="text-align:right">SH1</th>
            <th style="text-align:right">SH2</th>
            <th style="text-align:right">SH3</th>
            <th style="text-align:right;color:var(--accent-light)">Buffer 2J</th>
            <th style="text-align:right;color:var(--warning-color)">Sisa Stok</th>
            <th style="text-align:right">Total <i>(Netto)</i></th>
            <th style="text-align:center;width:100px" class="pallet-col-header">Qty/Pallet</th>
            <th style="text-align:center;width:90px" class="pallet-col-header">Jumlah Pallet</th>
            <th style="text-align:right;width:100px" class="pallet-col-header">Total SPB</th>
          </tr>
        </thead>
      `;const C=document.createElement("tbody");let g=0;E.forEach((H,A)=>{const M=document.createElement("tr"),O=H.palletQty>0?Math.ceil(H.total/H.palletQty):0;g+=O,M.innerHTML=`
          <td>${H.name}</td>
          <td style="text-align:center"><span class="badge badge-accent">${H.uom}</span></td>
          <td style="text-align:right">${PMCStore.formatDecimal(H.sh1,4)}</td>
          <td style="text-align:right">${PMCStore.formatDecimal(H.sh2,4)}</td>
          <td style="text-align:right">${PMCStore.formatDecimal(H.sh3,4)}</td>
          <td style="text-align:right;color:var(--accent-light)">+${PMCStore.formatDecimal(H.buffer,4)}</td>
          <td style="text-align:right;color:var(--warning-color)">${PMCStore.formatDecimal(H.sisaStok,4)}</td>
          <td style="text-align:right"><strong>${PMCStore.formatDecimal(H.total,4)}</strong></td>
          <td style="text-align:center" class="pallet-input-cell"></td>
          <td style="text-align:center" class="pallet-result-cell"></td>
          <td style="text-align:right" class="spb-result-cell"></td>
        `;const j=M.querySelector(".pallet-input-cell");j.innerHTML=`<strong>${H.palletQty?PMCStore.formatNumber(H.palletQty):"-"}</strong>`;const R=M.querySelector(".pallet-result-cell"),J=M.querySelector(".spb-result-cell");if(H.palletQty>0){const W=document.createElement("span");W.className="pallet-count-badge",W.textContent=`${O} plt`,R.appendChild(W),J.innerHTML=`<strong>${PMCStore.formatDecimal(H.totalSPB,4)}</strong>`}else R.innerHTML='<span style="color:var(--text-muted);font-size:var(--fs-xs)">—</span>',J.innerHTML=`<strong>${PMCStore.formatDecimal(H.totalSPB,4)}</strong>`;C.appendChild(M)}),w.appendChild(C);const L=document.createElement("tfoot");L.innerHTML=`
        <tr>
          <td colspan="8" style="font-weight:600;color:var(--accent-light)">TOTAL</td>
          <td style="text-align:center"></td>
          <td style="text-align:center">
            <span class="pallet-count-total">${g} pallet</span>
          </td>
          <td style="text-align:right"></td>
        </tr>
      `,w.appendChild(L),t.appendChild(w),f.appendChild(t),s.appendChild(f)}if(S==="persku"||S==="grouped"){const f=document.createElement("div");f.className="section";const i=document.createElement("div");i.className="section-header",i.innerHTML='<h3 class="section-title">Detail Per SKU</h3>',f.appendChild(i),x.forEach(t=>{const w=B.has(t.skuId),C=document.createElement("div");C.className=`accordion-item ${w?"open":""}`;const g=document.createElement("div");g.className="accordion-header",g.innerHTML=`
          <span class="accordion-arrow"></span>
          <span class="accordion-title">${t.skuName}</span>
          <span class="accordion-badge" style="color:var(--text-muted);font-size:var(--fs-sm);">
            SH1: ${PMCStore.formatNumber(t.sh1)} / SH2: ${PMCStore.formatNumber(t.sh2)} / SH3: ${PMCStore.formatNumber(t.sh3)} Box
          </span>
        `,g.addEventListener("click",()=>{B.has(t.skuId)?B.delete(t.skuId):B.add(t.skuId),T()}),C.appendChild(g);const L=document.createElement("div");L.className="accordion-body",w&&L.appendChild(DataTableComponent.create({columns:[{key:"name",label:"Komponen"},{key:"coefficient",label:"Rumus",align:"center",render:H=>`×${PMCStore.formatDecimal(H,6)}`},{key:"uom",label:"UOM",align:"center",render:H=>`<span class="badge badge-accent">${H}</span>`},{key:"sh1",label:"SH1",align:"right",render:H=>PMCStore.formatDecimal(H,4)},{key:"sh2",label:"SH2",align:"right",render:H=>PMCStore.formatDecimal(H,4)},{key:"sh3",label:"SH3",align:"right",render:H=>PMCStore.formatDecimal(H,4)},{key:"buffer",label:"Buffer 2J",align:"right",render:H=>`<span style="color:var(--accent-light)">+${PMCStore.formatDecimal(H,4)}</span>`},{key:"total",label:"Total",align:"right",render:(H,A)=>`<strong>${PMCStore.formatDecimal(H,4)} ${A.uom}</strong>`}],data:t.materials})),C.appendChild(L),f.appendChild(C)}),s.appendChild(f)}const b=document.createElement("div");b.className="action-bar";const v=document.createElement("button");v.className="btn btn-secondary",v.innerHTML="Kembali",v.addEventListener("click",()=>{window.location.hash="/summary"});const m=document.createElement("button");m.className="btn btn-success btn-lg",m.innerHTML="Tandai Selesai",m.addEventListener("click",()=>{PMCStore.markDateConverted(e),ToastComponent.show(`Tanggal ${PMCStore.formatDate(e)} ditandai selesai!`,"success"),T()}),b.appendChild(v),b.appendChild(m),s.appendChild(b),I.appendChild(s)}async function P(I="all"){if(!e)return;const{perSku:y,grouped:c}=await PMCStore.getMaterialRequirements(e),s=XLSX.utils.book_new();if(I==="all"){const o=[["Material","UOM","SH1","SH2","SH3","Buffer 2J","Sisa Stok","Total Netto","Qty/Pallet","Jumlah Pallet","Total SPB"],...c.map(n=>[n.name,n.uom,n.sh1,n.sh2,n.sh3,n.buffer,n.sisaStok,n.total,n.palletQty||"-",n.palletCount||"-",n.totalSPB])];XLSX.utils.book_append_sheet(s,XLSX.utils.aoa_to_sheet(o),"List Kebutuhan Bahan"),y.forEach(n=>{const l=[["Komponen","Koefisien","UOM","SH1","SH2","SH3","Buffer 2J","Total"],...n.materials.map(r=>[r.name,r.coefficient,r.uom,r.sh1,r.sh2,r.sh3,r.buffer,r.total])],a=n.skuName.substring(0,31).replace(/[\\/:*?[\]]/g,"_");XLSX.utils.book_append_sheet(s,XLSX.utils.aoa_to_sheet(l),a)})}else if(I==="spb"){const o=[["Material","Total SPB"]];c.forEach(n=>{n.totalSPB>0&&o.push([n.name,n.totalSPB])}),XLSX.utils.book_append_sheet(s,XLSX.utils.aoa_to_sheet(o),"Total SPB")}XLSX.writeFile(s,`List_Kebutuhan_Bahan_${e}.xlsx`),ToastComponent.show("File Excel berhasil di-export!","success")}return{render:T}})();window.MaterialCalcPage=tt;const at=(()=>{let e="";async function S(){if(!window.location.hash.startsWith("#/distribution"))return;ChartWrapper.destroyAll();const I=document.getElementById("page-content");I.innerHTML="";const y=window.location.hash.includes("view=tv"),c=PMCStore.getUniqueDates();if(!e&&c.length>0){const R=new Date().toISOString().split("T")[0];e=c.includes(R)?R:c[0]}const s=document.createElement("div");s.style.display="flex",s.style.gap="8px",s.style.alignItems="center";const o=document.createElement("select");o.className="form-input",o.style.padding="4px 8px",o.style.height="36px",o.innerHTML='<option value="spb">1. Total SPB</option><option value="all">2. Semua List Kebutuhan</option>';const n=document.createElement("button");n.className="btn btn-secondary",n.innerHTML="⬇ Export Excel",n.style.height="36px",n.addEventListener("click",()=>P(o.value)),s.appendChild(o),s.appendChild(n),TopbarComponent.render("/distribution",[s]);const l=document.createElement("div");l.className="page-enter";const a=document.createElement("div");a.style.cssText="display:flex;align-items:center;gap:8px;margin-bottom:20px;",a.innerHTML=`
      <span class="badge badge-accent" style="font-size:0.8rem;padding:4px 12px;">SPB Harian</span>
      <span style="color:var(--text-secondary);font-size:var(--fs-sm);">Pembagian pengiriman material per shift berdasarkan Total SPB dan Sisa Stok</span>
    `,y||l.appendChild(a);const r=document.createElement("div");r.className="material-view-header";const k=document.createElement("div");k.className="toolbar",k.style.marginBottom="0";const h=document.createElement("span");h.style.cssText="color:var(--text-secondary);font-size:var(--fs-sm);",h.textContent="Tanggal:",k.appendChild(h);const p=document.createElement("select");if(p.className="filter-select",c.forEach(R=>{p.innerHTML+=`<option value="${R}" ${R===e?"selected":""}>${PMCStore.formatDate(R)}</option>`}),p.addEventListener("change",R=>{e=R.target.value,S()}),k.appendChild(p),r.appendChild(k),y||l.appendChild(r),!e){l.innerHTML+='<div class="empty-state"><div class="empty-state-icon">📭</div><div class="empty-state-text">Belum ada data jadwal.</div></div>',I.appendChild(l);return}const d=document.createElement("div");d.className="section",d.innerHTML='<div class="loading-spinner">Mengkalkulasi Distribusi SPB Harian...</div>',l.appendChild(d),I.appendChild(l);const[x,E]=await Promise.all([PMCStore.getMaterialRequirements(e),PMCStore.getHourlyDistribution(e)]);d.remove();const b=(x==null?void 0:x.grouped)||[],v=B(b,E);if(y){const R=document.createElement("div");R.className="glass-card section",R.style.padding="var(--sp-5)",R.style.marginBottom="var(--sp-6)";const J=document.createElement("h3");J.style.cssText="margin-bottom:var(--sp-6); font-size:var(--fs-md); font-weight:700; color:var(--text-primary); text-align:center;",J.innerHTML="Persentase Pengiriman Harian per Shift",R.appendChild(J);const W=document.createElement("div");W.style.cssText="display:flex; justify-content:space-around; align-items:center; flex-wrap:wrap; gap:var(--sp-5);";const G=[{key:"SH1",label:"Shift 1",color:"#6c5ce7",glow:"rgba(108, 92, 231, 0.7)"},{key:"SH2",label:"Shift 2",color:"#00e0a3",glow:"rgba(0, 224, 163, 0.7)"},{key:"SH3",label:"Shift 3",color:"#00d2ff",glow:"rgba(0, 210, 255, 0.7)"}];for(const K of G){const Q=await PMCStore.calculateShiftProgress(K.key,e),ee=`conic-gradient(${K.color} ${Q}%, transparent 0)`;W.innerHTML+=`
          <div class="radial-ring-container">
            <div class="radial-ring" style="background:${ee}; --ring-glow:${K.glow};">
              <span class="radial-ring-value">${Q}%</span>
            </div>
            <span class="radial-ring-label" style="color:${K.color}; text-shadow:0 0 5px ${K.glow};">${K.label}</span>
          </div>
        `}R.appendChild(W),l.appendChild(R)}const m=document.createElement("div");m.className="section";const f=document.createElement("div");f.className="section-header",f.innerHTML='<h3 class="section-title">🚚 SPB HARIAN (Distribusi per Shift)</h3>',m.appendChild(f);const i=document.createElement("div");i.className="table-container";const t=document.createElement("table");t.className="data-table",t.innerHTML=`
      <thead>
        <tr>
          <th>Material</th>
          <th style="text-align:center">UOM</th>
          <th style="text-align:right">Total SPB</th>
          <th style="text-align:right">Sisa Stok</th>
          <th style="text-align:right;color:var(--primary-color)">Kirim SH1</th>
          <th style="text-align:right;color:var(--primary-color)">Kirim SH2</th>
          <th style="text-align:right;color:var(--primary-color)">Kirim SH3</th>
          <th style="text-align:right">Total Kirim</th>
          <th style="text-align:center">% SH1</th>
          <th style="text-align:center">% SH2</th>
          <th style="text-align:center">% SH3</th>
        </tr>
      </thead>
    `;const w=document.createElement("tbody");v.forEach(R=>{if(R.totalSPB<=0)return;const J=R.totalSPB>0?(R.kirimSH1/R.totalSPB*100).toFixed(1):"0.0",W=R.totalSPB>0?(R.kirimSH2/R.totalSPB*100).toFixed(1):"0.0",G=R.totalSPB>0?(R.kirimSH3/R.totalSPB*100).toFixed(1):"0.0",K=document.createElement("tr");K.innerHTML=`
        <td>${R.name}</td>
        <td style="text-align:center"><span class="badge badge-accent">${R.uom}</span></td>
        <td style="text-align:right;font-weight:600">${PMCStore.formatDecimal(Math.ceil(R.totalSPB),4)}</td>
        <td style="text-align:right;color:var(--warning-color)">${PMCStore.formatDecimal(Math.ceil(R.sisaStok),4)}</td>
        <td style="text-align:right;color:var(--primary-color);font-weight:600">${PMCStore.formatDecimal(Math.ceil(R.kirimSH1),4)}</td>
        <td style="text-align:right;color:var(--primary-color);font-weight:600">${PMCStore.formatDecimal(Math.ceil(R.kirimSH2),4)}</td>
        <td style="text-align:right;color:var(--primary-color);font-weight:600">${PMCStore.formatDecimal(Math.ceil(R.kirimSH3),4)}</td>
        <td style="text-align:right;font-weight:bold">${PMCStore.formatDecimal(Math.ceil(R.kirimSH1+R.kirimSH2+R.kirimSH3),4)}</td>
        <td style="text-align:center">${T(J)}</td>
        <td style="text-align:center">${T(W)}</td>
        <td style="text-align:center">${T(G)}</td>
      `,w.appendChild(K)}),t.appendChild(w),i.appendChild(t),m.appendChild(i),l.appendChild(m);const C=document.createElement("div");C.className="section",C.style.marginTop="var(--sp-6)";const g=document.createElement("div");g.className="section-header",g.innerHTML='<h3 class="section-title">📊 Ringkasan Distribusi per Shift</h3>',C.appendChild(g);const L=document.createElement("div");L.style.display="grid",L.style.gridTemplateColumns="repeat(3, 1fr)",L.style.gap="var(--sp-4)";const H=["Shift 1","Shift 2","Shift 3"],A=["kirimSH1","kirimSH2","kirimSH3"],M=["var(--primary-color)","var(--accent-color)","var(--success-color)"];H.forEach((R,J)=>{const W=document.createElement("div");W.className="card",W.style.textAlign="center";let G=0,K=0;v.forEach(Q=>{Q[A[J]]>0&&(G+=Q[A[J]],K++)}),W.innerHTML=`
        <h4 style="color:${M[J]};margin-bottom:var(--sp-2)">${R}</h4>
        <div style="font-size:1.8rem;font-weight:bold;color:var(--text-main)">${K}</div>
        <div style="color:var(--text-secondary);font-size:var(--fs-sm);margin-bottom:var(--sp-2)">Jenis Material Dikirim</div>
        <div style="font-size:var(--fs-sm);color:var(--text-muted)">Total item: ${PMCStore.formatDecimal(Math.ceil(G),4)}</div>
      `,L.appendChild(W)}),C.appendChild(L),l.appendChild(C);const j=(await PMCStore.getManualSpbs()).filter(R=>(R.targetDate?R.targetDate.split("T")[0]:R.createdAt.split("T")[0])===e);if(j.length>0){const R=document.createElement("div");R.className="section",R.style.marginTop="var(--sp-6)",R.style.border="2px dashed var(--accent-color)",R.style.background="rgba(108, 92, 231, 0.05)";const J=document.createElement("div");J.className="section-header",J.innerHTML='<h3 class="section-title">📋 SPB Manual (Permintaan Tambahan di Luar Jadwal Otomatis)</h3>',R.appendChild(J);const W=document.createElement("div");W.className="table-container";const G=document.createElement("table");G.className="data-table",G.innerHTML=`
        <thead>
          <tr>
            <th>No SPB</th>
            <th>Peminta</th>
            <th>Material</th>
            <th style="text-align:right">Total Diminta</th>
            <th style="text-align:right">Sudah Disiapkan</th>
            <th>Status</th>
            <th>Keterangan</th>
          </tr>
        </thead>
      `;const K=document.createElement("tbody");j.forEach(Q=>{Q.items.forEach((ee,U)=>{const X=document.createElement("tr"),_=ee.status==="completed"?'<span class="badge badge-success">Selesai</span>':'<span class="badge badge-warning">Proses</span>';X.innerHTML=`
            ${U===0?`<td rowspan="${Q.items.length}" style="vertical-align:top;font-weight:600;color:var(--accent-color);">${Q.spbNumber}</td>`:""}
            ${U===0?`<td rowspan="${Q.items.length}" style="vertical-align:top;">${Q.requestedBy}</td>`:""}
            <td>${ee.materialName}</td>
            <td style="text-align:right;font-weight:bold;">${ee.qtyPallets} Palet</td>
            <td style="text-align:right;color:var(--primary-color);">${ee.scannedPallets} Palet</td>
            <td>${_}</td>
            ${U===0?`<td rowspan="${Q.items.length}" style="vertical-align:top;color:var(--text-secondary);font-size:var(--fs-sm);">${Q.reason||"-"}</td>`:""}
          `,K.appendChild(X)})}),G.appendChild(K),W.appendChild(G),R.appendChild(W),l.appendChild(R)}I.appendChild(l)}function B(I,y){const c=[];return I.forEach(s=>{if(s.totalSPB<=0){c.push({name:s.name,uom:s.uom,totalSPB:0,sisaStok:s.sisaStok,needSH1:s.sh1,needSH2:s.sh2,needSH3:s.sh3,bufferPerShift:s.buffer,kirimSH1:0,kirimSH2:0,kirimSH3:0});return}const o=y.find(r=>r.name===s.name),l=[s.sh1,s.sh2,s.sh3].filter(r=>r>0).length||1,a=s.buffer/l;c.push({name:s.name,uom:s.uom,totalSPB:s.totalSPB,sisaStok:s.sisaStok,needSH1:s.sh1,needSH2:s.sh2,needSH3:s.sh3,bufferPerShift:a,kirimSH1:o?o.kirimSH1:0,kirimSH2:o?o.kirimSH2:0,kirimSH3:o?o.kirimSH3:0})}),c}function T(I){const y=parseFloat(I);if(y<=0)return'<span style="color:var(--text-muted);">0%</span>';let c="var(--accent-light)";return y>40&&(c="var(--primary-color)"),`<span style="font-weight:600;color:${c}">${I}%</span>`}async function P(I="spb"){if(!e)return;const y=await PMCStore.getMaterialRequirements(e),c=await PMCStore.getHourlyDistribution(e),s=(y==null?void 0:y.grouped)||[],o=B(s,c),n=XLSX.utils.book_new();if(I==="all"){const l=[["Material","UOM","Total SPB","Sisa Stok","Kirim SH1","Kirim SH2","Kirim SH3","Total Kirim","% SH1","% SH2","% SH3"]];o.forEach(a=>{if(a.totalSPB<=0)return;const r=Math.ceil(a.kirimSH1)+Math.ceil(a.kirimSH2)+Math.ceil(a.kirimSH3),k=a.totalSPB>0?(Math.ceil(a.kirimSH1)/Math.ceil(a.totalSPB)*100).toFixed(1)+"%":"0%",h=a.totalSPB>0?(Math.ceil(a.kirimSH2)/Math.ceil(a.totalSPB)*100).toFixed(1)+"%":"0%",p=a.totalSPB>0?(Math.ceil(a.kirimSH3)/Math.ceil(a.totalSPB)*100).toFixed(1)+"%":"0%";l.push([a.name,a.uom,Math.ceil(a.totalSPB),Math.ceil(a.sisaStok),Math.ceil(a.kirimSH1),Math.ceil(a.kirimSH2),Math.ceil(a.kirimSH3),r,k,h,p])}),XLSX.utils.book_append_sheet(n,XLSX.utils.aoa_to_sheet(l),"Semua List Kebutuhan")}else if(I==="spb"){const l=[["Kode Oracle","Nama Item","Total SPB","UOM"]],a=r=>{for(const k of PMCStore.bomData)for(const h of k.components)if(h.name===r)return h.oracleCode||"-";return"-"};o.forEach(r=>{if(r.totalSPB>0){const k=a(r.name);l.push([k,r.name,Math.ceil(r.totalSPB),r.uom])}}),XLSX.utils.book_append_sheet(n,XLSX.utils.aoa_to_sheet(l),"Total SPB")}XLSX.writeFile(n,`SPB_HARIAN_${e}.xlsx`),ToastComponent.show("File Excel SPB Harian berhasil di-export!","success")}return{render:S}})();window.DistributionPage=at;const nt=(()=>{let e="";async function B(){if(!window.location.hash.startsWith("#/distribution/hourly"))return;ChartWrapper.destroyAll();const P=document.getElementById("page-content"),I=PMCStore.getUniqueDates();!e&&I.length>0&&(e=I[0]),e?P.innerHTML=`
        <div style="display:flex; align-items:center; justify-content:center; height:400px; color:var(--text-muted); flex-direction:column; gap:var(--sp-4);">
          <div class="spinner"></div>
          <p>Menyusun jadwal distribusi per jam dari database...</p>
        </div>
      `:P.innerHTML="";const y=document.createElement("button");y.className="btn btn-secondary",y.innerHTML="⬇ Export Excel",y.addEventListener("click",()=>T()),TopbarComponent.render("/distribution/hourly",[y]);const c=document.createElement("div");c.className="page-enter";const s=document.createElement("div");s.style.cssText="display:flex;align-items:center;gap:8px;margin-bottom:20px;";const o=ShiftConfig.getGroupCount(e),n=ShiftConfig.isSaturday(e)?" (Jadwal Sabtu)":"";s.innerHTML=`
      <span class="badge badge-accent" style="font-size:0.8rem;padding:4px 12px;">Distribusi / Jam${n}</span>
      <span style="color:var(--text-secondary);font-size:var(--fs-sm);">Jadwal pengiriman material per jam (${o} group/shift) — 1 Ritase = 10 Pallet</span>
    `,c.appendChild(s);const l=document.createElement("div");l.className="material-view-header";const a=document.createElement("div");a.className="toolbar",a.style.marginBottom="0";const r=document.createElement("span");r.style.cssText="color:var(--text-secondary);font-size:var(--fs-sm);",r.textContent="Tanggal:",a.appendChild(r);const k=document.createElement("select");if(k.className="filter-select",I.forEach(i=>{k.innerHTML+=`<option value="${i}" ${i===e?"selected":""}>${PMCStore.formatDate(i)}</option>`}),k.addEventListener("change",i=>{e=i.target.value,B()}),a.appendChild(k),l.appendChild(a),c.appendChild(l),!e){c.innerHTML+='<div class="empty-state"><div class="empty-state-icon">📭</div><div class="empty-state-text">Belum ada data jadwal.</div></div>',P.appendChild(c);return}const h=e?await PMCStore.getMergedHourlyDistribution(e):[];e&&(P.innerHTML="");const p=["SH1","SH2","SH3"],d=["Shift 1","Shift 2","Shift 3"],x=["var(--primary-color)","var(--accent-color)","var(--success-color)"];p.forEach((i,t)=>{const w=document.createElement("div");w.className="section",w.style.marginTop=t>0?"var(--sp-6)":"0";const C=document.createElement("div");C.className="section-header",C.innerHTML=`<h3 class="section-title" style="color:${x[t]}">🕐 ${d[t]}</h3>`,w.appendChild(C);const g=document.createElement("div");g.className="table-container";const L=document.createElement("table");L.className="data-table";const H=ShiftConfig.getSlots(e);let A="";H[i].forEach(U=>{A+=`<th style="text-align:center;font-size:var(--fs-xs)">Group ${U.id}<br><span style="color:var(--text-muted);font-weight:400">${U.label}</span></th>`}),L.innerHTML=`
        <thead>
          <tr>
            <th>Material</th>
            <th style="text-align:right">SPB Shift</th>
            ${A}
            <th style="text-align:right">Total Qty</th>
          </tr>
        </thead>
      `;const M=document.createElement("tbody"),O=`kirim${i}`,j=h.filter(U=>U[O]>0);if(j.length===0){const U=document.createElement("tr");U.innerHTML=`<td colspan="${2+H[i].length+1}" style="text-align:center;color:var(--text-muted);padding:var(--sp-4)">Tidak ada pengiriman di shift ini.</td>`,M.appendChild(U)}j.forEach(U=>{const X=document.createElement("tr");U.slots[i];let _="";H[i].forEach((Z,te)=>{const u=U.slots&&U.slots[i]?U.slots[i][te]:void 0;if(!u){_+='<td style="text-align:center;vertical-align:top;padding-top:8px"><span style="color:var(--text-muted)">—</span></td>';return}const $=u.pending?"var(--warning-color)":u.pallets>0?"var(--primary-color)":"var(--text-muted)",D=u.pending?' <span style="font-size:9px;color:var(--warning-color)" title="Pending: stok masih cukup">⏸</span>':"";let N="";if(u.details&&u.details.length>0){const F={};u.details.forEach(z=>{const q=`${z.supplier}|${z.qty}`;F[q]||(F[q]={supplier:z.supplier,qty:z.qty,count:0}),F[q].count++}),N='<div style="display:flex;flex-direction:column;gap:2px;margin-top:4px">',Object.values(F).forEach(z=>{const q=z.supplier==="Master Data",V=z.supplier==="Aktual Gudang"?"var(--success-color)":q?"var(--text-muted)":"var(--accent-color)";N+=`<span style="font-size:10px;padding:2px 4px;border-radius:4px;background:var(--bg-secondary);color:${V};border:1px solid var(--border-color);white-space:nowrap">${z.count}x ${z.supplier} (${z.qty})</span>`}),N+="</div>"}_+=`
            <td style="text-align:center;vertical-align:top;padding-top:8px">
              <span style="color:${$};font-weight:${u.pallets>0?"600":"400"}">${u.pallets>0?PMCStore.formatDecimal(u.pallets,4):"—"}${D}</span>
              ${N}
            </td>
          `}),X.innerHTML=`
          <td>${U.name}${U.isManualRow?' <span class="badge badge-accent" style="font-size:9px;padding:2px 6px;">Manual</span>':""}</td>
          <td style="text-align:right;font-weight:600">${PMCStore.formatDecimal(U[O],4)}</td>
          ${_}
          <td style="text-align:right;font-weight:bold">${PMCStore.formatDecimal(U[O],4)}</td>
        `,M.appendChild(X)});const R=document.createElement("tfoot");let J=0;j.forEach(U=>{J+=U[O]});let W="";H[i].forEach((U,X)=>{let _=0;j.forEach(Z=>{const te=Z.slots&&Z.slots[i]?Z.slots[i][X]:void 0;te&&(_+=te.pallets)}),W+=`<td style="text-align:center;font-weight:600">${_>0?PMCStore.formatDecimal(_,4):"—"}</td>`});let G="",K=0;H[i].forEach((U,X)=>{let _=0;j.forEach(Z=>{const te=Z.slots&&Z.slots[i]?Z.slots[i][X]:void 0;if(te&&te.details&&te.details.length>0)_+=te.details.length;else if(te&&te.pallets>0){const u=PMCStore.getPalletQty(Z.name);_+=u>0?Math.ceil(te.pallets/u):0}}),K+=_,G+=`<td style="text-align:center;font-weight:600;color:var(--accent-color)">${_>0?_:"—"}</td>`});let Q="",ee=0;H[i].forEach((U,X)=>{let _=0;j.forEach(te=>{const u=te.slots&&te.slots[i]?te.slots[i][X]:void 0;if(u&&u.details&&u.details.length>0)_+=u.details.length;else if(u&&u.pallets>0){const $=PMCStore.getPalletQty(te.name);_+=$>0?Math.ceil(u.pallets/$):0}});const Z=_>0?Math.ceil(_/10):0;ee+=Z,Q+=`<td style="text-align:center;font-weight:bold;color:var(--primary-color)">${Z>0?Z:"—"}</td>`}),R.innerHTML=`
        <tr>
          <td colspan="2" style="font-weight:bold;color:${x[t]}">Total Qty</td>
          ${W}
          <td style="text-align:right;font-weight:bold">${PMCStore.formatDecimal(J,4)}</td>
        </tr>
        <tr style="background:var(--bg-secondary)">
          <td colspan="2" style="font-weight:bold;color:var(--accent-color)">Total Pallet</td>
          ${G}
          <td style="text-align:right;font-weight:bold;color:var(--accent-color)">${K}</td>
        </tr>
        <tr style="background:var(--bg-secondary)">
          <td colspan="2" style="font-weight:bold;color:var(--primary-color)">Ritase <span style="font-weight:400;font-size:var(--fs-xs)">(1 rit = 10 plt)</span></td>
          ${Q}
          <td style="text-align:right;font-weight:bold;font-size:var(--fs-lg);color:var(--primary-color)">${ee}</td>
        </tr>
      `,L.appendChild(M),L.appendChild(R),g.appendChild(L),w.appendChild(g),c.appendChild(w)});const E=document.createElement("div");E.className="section",E.style.marginTop="var(--sp-6)";const b=document.createElement("div");b.className="section-header",b.innerHTML='<h3 class="section-title">Ringkasan Total Qty per Shift</h3>',E.appendChild(b);const v=document.createElement("div");v.style.display="grid",v.style.gridTemplateColumns="repeat(4, 1fr)",v.style.gap="var(--sp-4)";let m=0;p.forEach((i,t)=>{let w=0;const C=`kirim${i}`;h.filter(L=>L[C]>0).forEach(L=>{w+=L[C]}),m+=w;const g=document.createElement("div");g.className="card",g.style.textAlign="center",g.innerHTML=`
        <h4 style="color:${x[t]};margin-bottom:var(--sp-2)">${d[t]}</h4>
        <div style="font-size:1.6rem;font-weight:bold">${PMCStore.formatDecimal(w,4)}</div>
        <div style="color:var(--text-secondary);font-size:var(--fs-sm)">Total Qty SPB</div>
      `,v.appendChild(g)});const f=document.createElement("div");f.className="card",f.style.textAlign="center",f.style.borderColor="var(--primary-color)",f.innerHTML=`
      <h4 style="color:var(--primary-color);margin-bottom:var(--sp-2)">Total Hari Ini</h4>
      <div style="font-size:1.6rem;font-weight:bold;color:var(--primary-color)">${PMCStore.formatDecimal(m,4)}</div>
      <div style="color:var(--text-secondary);font-size:var(--fs-sm)">Total Qty SPB</div>
    `,v.appendChild(f),E.appendChild(v),c.appendChild(E),P.appendChild(c)}async function T(){if(!e)return;const P=await PMCStore.getMergedHourlyDistribution(e),I=XLSX.utils.book_new(),y=["SH1","SH2","SH3"],c=["Shift 1","Shift 2","Shift 3"];y.forEach((s,o)=>{const l=ShiftConfig.getSlots(e)[s],a=["Material","SPB Shift"];l.forEach(h=>{a.push(`G${h.id} Qty (${h.label})`)}),a.push("Total Qty");const r=[a],k=`kirim${s}`;P.filter(h=>h[k]>0).forEach(h=>{const p=[h.name,h[k]];(h.slots[s]||[]).forEach(d=>{p.push(d.pallets||0)}),p.push(h[k]),r.push(p)}),XLSX.utils.book_append_sheet(I,XLSX.utils.aoa_to_sheet(r),c[o])}),XLSX.writeFile(I,`Distribusi_Per_Jam_${e}.xlsx`),ToastComponent.show("File Excel Distribusi per Jam berhasil di-export!","success")}return{render:B}})();window.DistributionHourlyPage=nt;const ot=(()=>{let e=new Date().toISOString().split("T")[0],S=[],B=[];function T(){const s=new Set;PMCStore.bomData.forEach(n=>{n.components.forEach(l=>s.add(l.name))}),B=[...s].sort();const o=PMCStore.getStockCheck(e);S=JSON.parse(JSON.stringify(o.blocks))}function P(){if(window.location.hash!=="#/stock")return;B.length||T(),ChartWrapper.destroyAll();const s=document.getElementById("page-content");s.innerHTML="";const o=PMCStore.getBlockLayout(),n=document.createElement("div");n.className="page-enter";const l=document.createElement("div");l.className="page-header",l.style.display="flex",l.style.justifyContent="space-between",l.style.alignItems="center";const a=document.createElement("div");a.innerHTML=`
      <h2 class="page-title">Cek Stok Awal Shift</h2>
      <p class="page-subtitle">Pengecekan stok fisik awal area pabrik per blok (per pallet)</p>
    `,l.appendChild(a);const r=document.createElement("div");r.className="toolbar",r.innerHTML='<span style="color:var(--text-secondary);font-size:var(--fs-sm);">Tanggal:</span>';const k=document.createElement("input");k.type="date",k.className="form-input",k.value=e,k.addEventListener("change",m=>{e=m.target.value,T(),P()}),r.appendChild(k);const h=document.createElement("button");h.className="btn btn-secondary",h.innerHTML="⬇ Export Excel",h.addEventListener("click",c),r.appendChild(h),l.appendChild(r),n.appendChild(l);const p=document.createElement("div");p.className="card",p.style.marginBottom="var(--sp-6)",p.style.padding="var(--sp-4)",p.style.border="1px solid var(--border-color)",p.style.backgroundColor="var(--bg-secondary)";const d=document.createElement("h3");d.textContent="📈 Total Summary Keseluruhan Stok Awal",d.style.marginBottom="var(--sp-4)",d.style.color="var(--accent-color)",d.style.borderBottom="1px solid var(--border-color)",d.style.paddingBottom="var(--sp-2)",p.appendChild(d);const x=document.createElement("div");y(S,x),p.appendChild(x),n.appendChild(p),document.createElement("div");const E=document.createElement("div");E.style.display="flex",E.style.flexDirection="column",E.style.gap="var(--sp-6)",S.length===0&&(E.innerHTML='<div class="empty-state">Belum ada blok yang diinisialisasi. Atur di Master Layout Blok.</div>'),S.forEach(m=>{const f=o.find(M=>M.id===m.id)||{blockCode:m.id,rows:[]},i=f.blockCode||m.id,t=document.createElement("div");t.className="card",t.style.padding="var(--sp-4)",t.style.border="1px solid var(--border-color)";const w=document.createElement("div");w.style.marginBottom="var(--sp-4)",w.style.paddingBottom="var(--sp-2)",w.style.borderBottom="1px solid var(--border-color)",w.innerHTML=`<h3 style="margin:0;color:var(--accent-color);">📍 Blok ${i}</h3>`,t.appendChild(w);const C=document.createElement("div");C.style.display="grid",C.style.gridTemplateColumns="2fr 1fr",C.style.gap="var(--sp-6)",C.style.alignItems="flex-start";const g=document.createElement("div");g.style.display="flex",g.style.flexDirection="column",g.style.gap="var(--sp-4)",(!m.rows||m.rows.length===0)&&(g.innerHTML='<div style="color:var(--text-muted);font-size:var(--fs-sm);">Tidak ada baris material yang diinisialisasi untuk blok ini.</div>'),(m.rows||[]).forEach(M=>{const j=(f.rows.find(Q=>Q.id===M.id)||{rowNumber:M.id}).rowNumber||M.id,R=document.createElement("div");R.className="material-section",R.style.border="1px dashed var(--border-color)",R.style.padding="var(--sp-4)",R.style.borderRadius="var(--radius-md)",R.style.backgroundColor="var(--bg-secondary)";const J=document.createElement("div");J.style.marginBottom="var(--sp-3)";const W=(PMCStore.transitInfoCache.blocks||[]).flatMap(Q=>Q.rows).find(Q=>Q.id===M.id);let G="";W&&W.material&&M.material&&W.material!==M.material&&(G=`<div style="font-size:10px; color:var(--warning); margin-top:4px; font-style:italic;">⚠️ Lokasi Salah! Barang ini seharusnya di Blok khusus ${W.material}. Harap pindahkan!</div>`),J.innerHTML=`
          <div style="font-size:var(--fs-sm);font-weight:700;color:var(--primary-color);margin-bottom:2px;">B.${i}.${j}</div>
          <strong style="font-size:var(--fs-lg);color:var(--text-main);">${M.material}</strong>
          ${G}
        `,R.appendChild(J);const K=document.createElement("div");K.style.display="grid",K.style.gridTemplateColumns="repeat(auto-fill, minmax(80px, 1fr))",K.style.gap="var(--sp-2)",M.pallets.forEach((Q,ee)=>{const U=document.createElement("div");U.style.display="flex",U.style.alignItems="center",U.style.gap="var(--sp-1)";const X=document.createElement("span");X.style.fontWeight="500",X.style.fontSize="var(--fs-xs)",X.style.color="var(--text-secondary)",X.style.minWidth="20px",X.textContent=`#${ee+1}`,U.appendChild(X);let _=Q!==void 0?Q:"";const Z=document.createElement("input");Z.type="text",Z.className="form-input",Z.style.width="100%",Z.style.padding="4px 6px",Z.style.fontSize="var(--fs-sm)",Z.style.textAlign="right",Z.value=_,Z.placeholder="Qty/Rumus..";const te=u=>{const $=u.target.value.trim();if(!$){M.pallets[ee]="",I(m,A);return}try{if(/^[0-9+\-*/().\s]+$/.test($)){const N=new Function(`return ${$}`)(),F=Math.round(parseFloat(N)*1e3)/1e3;u.target.value=F,M.pallets[ee]=F}else{const N=parseFloat($);u.target.value=isNaN(N)?"":N,M.pallets[ee]=isNaN(N)?"":N}}catch{u.target.value=_||"",M.pallets[ee]=_||""}_=u.target.value;const D=parseFloat(_);D>0&&D<15?(u.target.style.boxShadow="0 0 10px var(--warning)",u.target.style.borderColor="var(--warning)"):(u.target.style.boxShadow="",u.target.style.borderColor=""),I(m,A)};Z.addEventListener("blur",te),Z.addEventListener("keydown",u=>{u.key==="Enter"&&u.target.blur()}),U.appendChild(Z),K.appendChild(U)}),R.appendChild(K),g.appendChild(R)}),C.appendChild(g);const L=document.createElement("div");L.className="summary-box",L.style.backgroundColor="var(--bg-secondary)",L.style.padding="var(--sp-4)",L.style.borderRadius="var(--radius-md)",L.style.position="sticky",L.style.top="20px";const H=document.createElement("h4");H.textContent="📊 Summary Blok",H.style.marginBottom="var(--sp-3)",H.style.borderBottom="1px solid var(--border-color)",H.style.paddingBottom="var(--sp-2)",L.appendChild(H);const A=document.createElement("div");I(m,A),L.appendChild(A),C.appendChild(L),t.appendChild(C),E.appendChild(t)}),n.appendChild(E);const b=document.createElement("div");b.className="action-bar",b.style.marginTop="var(--sp-6)",b.style.display="flex",b.style.justifyContent="flex-end";const v=document.createElement("button");v.className="btn btn-success btn-lg",v.innerHTML="💾 Simpan Data Stok",v.addEventListener("click",()=>{PMCStore.saveStockCheck(e,S),ToastComponent.show("Data Stok berhasil disimpan!","success")}),b.appendChild(v),n.appendChild(b),s.appendChild(n),TopbarComponent.render("/stock")}function I(s,o){var k;if(!s.rows||s.rows.length===0){o.innerHTML='<div style="color:var(--text-muted);font-size:var(--fs-sm);">Belum ada data material di blok ini.</div>';return}const n={};let l=0;if(s.rows.forEach(h=>{h.material&&(n[h.material]||(n[h.material]={plt:0,pcs:0}),h.pallets.forEach(p=>{if(p!==""&&p!==null&&p!==void 0){const d=parseFloat(p);isNaN(d)||(n[h.material].plt++,n[h.material].pcs+=d,l++)}}))}),Object.keys(n).length===0){o.innerHTML='<div style="color:var(--text-muted);font-size:var(--fs-sm);">Material belum diisi.</div>';return}let a=`<table style="width:100%;font-size:var(--fs-sm);border-collapse:collapse;">
      <thead>
        <tr style="border-bottom:1px solid var(--border-color);color:var(--text-secondary);">
          <th style="padding-bottom:4px;text-align:left;">Material</th>
          <th style="padding-bottom:4px;text-align:right;">Pallet</th>
          <th style="padding-bottom:4px;text-align:right;">Total Pcs</th>
        </tr>
      </thead>
      <tbody>`;Object.keys(n).sort().forEach(h=>{n[h].plt>0&&(a+=`
          <tr style="border-bottom:1px dashed var(--border-color);">
            <td style="padding:6px 0;">${h}</td>
            <td style="padding:6px 0;text-align:right;"><span class="badge badge-accent">${n[h].plt}</span></td>
            <td style="padding:6px 0;text-align:right;font-weight:600;">${PMCStore.formatNumber(n[h].pcs)}</td>
          </tr>
        `)}),a+="</tbody></table>",a+=`<div style="margin-top:12px;font-weight:600;display:flex;justify-content:space-between;">
      <span>Total Seluruh Pallet:</span>
      <span style="color:var(--accent-light);">${l}</span>
    </div>`,o.innerHTML=a;const r=document.getElementById("global-summary-content");if(r)y(S,r);else{const h=document.querySelector(".page-enter > .card > div:last-child");h&&(((k=h.previousElementSibling)==null?void 0:k.textContent)||"").includes("Keseluruhan")&&y(S,h)}}function y(s,o){const n={};let l=0,a=0;if(s.forEach(k=>{(k.rows||[]).forEach(h=>{h.material&&(n[h.material]||(n[h.material]={plt:0,pcs:0}),h.pallets.forEach(p=>{if(p!==""&&p!==null&&p!==void 0){const d=parseFloat(p);isNaN(d)||(n[h.material].plt++,n[h.material].pcs+=d,l+=d,a++)}}))})}),Object.keys(n).length===0){o.innerHTML='<div style="color:var(--text-muted);font-size:var(--fs-sm);">Belum ada data dari blok manapun.</div>';return}let r='<div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(200px, 1fr));gap:var(--sp-4);">';Object.keys(n).sort().forEach(k=>{n[k].plt>0&&(r+=`
          <div style="background:var(--bg-main);padding:var(--sp-3);border-radius:var(--radius-md);border:1px solid var(--border-color);">
            <div style="font-weight:600;margin-bottom:var(--sp-1);color:var(--text-main);">${k}</div>
            <div style="display:flex;justify-content:space-between;font-size:var(--fs-sm);margin-bottom:4px;">
              <span style="color:var(--text-secondary);">Total Pcs:</span>
              <span style="font-weight:bold;">${PMCStore.formatNumber(n[k].pcs)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:var(--fs-sm);">
              <span style="color:var(--text-secondary);">Total Pallet:</span>
              <span class="badge badge-accent">${n[k].plt}</span>
            </div>
          </div>
        `)}),r+="</div>",r+=`
      <div style="margin-top:var(--sp-4);padding-top:var(--sp-4);border-top:1px solid var(--border-color);display:flex;gap:var(--sp-6);">
        <div style="font-size:var(--fs-lg);font-weight:bold;">Total Semua Pcs: <span style="color:var(--primary-color);">${PMCStore.formatNumber(l)}</span></div>
        <div style="font-size:var(--fs-lg);font-weight:bold;">Total Semua Pallet: <span style="color:var(--accent-light);">${a}</span></div>
      </div>
    `,o.innerHTML=r}function c(){const s=PMCStore.getBlockLayout(),o=XLSX.utils.book_new(),n=[["Blok","Material","Jumlah Pallet","Total Pcs"]];S.forEach(a=>{const k=(s.find(p=>p.id===a.id)||{blockCode:a.id}).blockCode||a.id,h={};(a.rows||[]).forEach(p=>{p.material&&(h[p.material]||(h[p.material]={plt:0,pcs:0}),p.pallets.forEach(d=>{if(d!==""&&d!==null){const x=parseFloat(d);isNaN(x)||(h[p.material].plt++,h[p.material].pcs+=x)}}))}),Object.keys(h).sort().forEach(p=>{h[p].plt>0&&n.push([`Blok ${k}`,p,h[p].plt,h[p].pcs])})}),XLSX.utils.book_append_sheet(o,XLSX.utils.aoa_to_sheet(n),"Summary Stok");const l=[["Blok","No. Baris","No. Pallet","Material","Qty Pcs"]];S.forEach(a=>{const r=s.find(h=>h.id===a.id)||{blockCode:a.id,rows:[]},k=r.blockCode||a.id;(a.rows||[]).forEach(h=>{const d=(r.rows.find(x=>x.id===h.id)||{rowNumber:h.id}).rowNumber||h.id;h.material&&h.pallets.forEach((x,E)=>{if(x!==""&&x!==null){const b=parseFloat(x);isNaN(b)||l.push([`Blok ${k}`,`B.${k}.${d}`,E+1,h.material,b])}})})}),XLSX.utils.book_append_sheet(o,XLSX.utils.aoa_to_sheet(l),"Detail Pallet"),XLSX.writeFile(o,`Cek_Stok_Awal_${e}.xlsx`),ToastComponent.show("File Excel Stok berhasil di-export!","success")}return{render:P}})();window.StockCheckPage=ot;const st=(()=>{let e="",S="",B="",T=new Set;function P(){var f;if(window.location.hash!=="#/warehouse/stock")return;ChartWrapper.destroyAll();const o=document.getElementById("page-content");let n=document.getElementById("warehouse-stock-page");const l=!n;if(l&&(n=document.createElement("div"),n.id="warehouse-stock-page",n.className="page-content",o.replaceChildren(n)),l){TopbarComponent.render("/warehouse/stock");const i=document.createElement("div");i.className="page-header",i.innerHTML=`
        <div>
          <h2 class="page-title">Stok Utama Gudang (WMS)</h2>
          <p class="page-subtitle">Pencatatan kedatangan inventaris gudang secara FIFO berdasarkan kemasan supplier.</p>
        </div>
        <button id="btn-add-stock" class="btn btn-primary">+ Terima Stok Baru</button>
      `,n.appendChild(i);const t=document.createElement("div");t.id="ws-pending-container",t.style.marginBottom="var(--sp-6)",n.appendChild(t);const w=document.createElement("div");w.className="dashboard-grid",w.id="ws-stats-row",n.appendChild(w);const C=document.createElement("div");C.className="section",C.id="ws-summary-section",C.style.marginTop="var(--sp-6)",n.appendChild(C);const g=document.createElement("div");g.className="section",g.id="ws-table-section",g.style.marginTop="var(--sp-6)",n.appendChild(g)}const a=document.getElementById("ws-pending-container");a&&s(a);const r=PMCStore.getWarehouseStock(),k=r.filter(i=>{const t=i.material.toLowerCase().includes(e.toLowerCase()),w=i.supplier.toLowerCase().includes(S.toLowerCase()),g=((i.barcodes?i.barcodes.join(" "):"")+" "+(i.barcodeStart||"")+" "+(i.barcodeEnd||"")).toLowerCase().includes(B.toLowerCase());return t&&w&&g}),h=new Set(k.map(i=>i.id)),p=new Set;T.forEach(i=>{h.has(i)&&p.add(i)}),T=p;const d={};r.forEach(i=>{d[i.material]||(d[i.material]={pallets:0,pcs:0}),d[i.material].pallets+=i.palletsAvailable,d[i.material].pcs+=i.palletsAvailable*i.qtyPerPallet});const x=Object.keys(d).length,E=r.reduce((i,t)=>i+t.palletsAvailable,0),b=document.getElementById("ws-stats-row");b&&b.replaceChildren(StatCardComponent.create({label:"Total Batch Aktif",value:r.length,icon:"🏷️",color:"rgba(108,92,231,0.12)",noAnim:!l}),StatCardComponent.create({label:"Material Tersedia",value:x,icon:"📦",color:"rgba(0,184,148,0.12)",noAnim:!l}),StatCardComponent.create({label:"Total Pallet",value:E,icon:"📋",color:"rgba(253,203,110,0.12)",noAnim:!l}));const v=document.getElementById("ws-summary-section");v&&(x===0?v.innerHTML="":v.innerHTML=`
          <h3 style="margin-bottom:var(--sp-4); color:var(--text-primary); font-size:var(--fs-md); display:flex; align-items:center; gap:8px;">
            <span style="font-size:1.2rem;"></span> Summary per Material
          </h3>
          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(200px, 1fr)); gap:var(--sp-4);">
            ${Object.keys(d).sort().map(i=>`
              <div style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:var(--sp-4); box-shadow:0 4px 6px rgba(0,0,0,0.05);">
                <div style="font-weight:700; color:var(--primary-color); font-size:var(--fs-base); margin-bottom:8px;">${i}</div>
                <div style="display:flex; justify-content:space-between; font-size:var(--fs-sm); margin-bottom:4px;">
                  <span style="color:var(--text-secondary);">Total Stok:</span>
                  <span style="font-weight:700; color:var(--text-primary);">${PMCStore.formatNumber(d[i].pcs)} <span style="color:var(--text-muted); font-weight:400; font-size:10px;">pcs</span></span>
                </div>
                <div style="display:flex; justify-content:space-between; font-size:var(--fs-sm);">
                  <span style="color:var(--text-secondary);">Jumlah Pallet:</span>
                  <span style="font-weight:700; color:var(--text-primary);">${d[i].pallets} <span style="color:var(--text-muted); font-weight:400; font-size:10px;">plt</span></span>
                </div>
              </div>
            `).join("")}
          </div>
        `);const m=document.getElementById("ws-table-section");m&&(r.length===0?m.innerHTML='<div class="empty-state"><div class="empty-state-icon"></div><div class="empty-state-text">Belum ada stok fisik terdaftar di gudang. Klik "+ Terima Stok Baru" untuk memulai.</div></div>':m.innerHTML=`
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--sp-4);">
            <h3 style="margin:0; font-size:var(--fs-md); color:var(--text-primary);">Daftar Detail Stok WMS</h3>
            <div>
              <button id="btn-delete-selected" class="btn btn-danger btn-sm" style="display:${T.size>0?"inline-block":"none"}; transition:all 0.2s;">
                <span style="margin-right:4px;"></span> Hapus Terpilih (<span id="delete-count">${T.size}</span>)
              </button>
            </div>
          </div>
          <table class="data-table">
            <thead>
              <tr>
                <th style="width: 40px; text-align: center;"><input type="checkbox" id="chk-selectAll" ${T.size===k.length&&k.length>0?"checked":""} style="cursor:pointer; accent-color:var(--primary-color);" /></th>
                <th>No MID</th>
                <th>No Barcode</th>
                <th>Tgl & Jam Masuk (FIFO)</th>
                <th>Material</th>
                <th>Supplier</th>
                <th style="text-align:right">Qty/Pallet</th>
                <th style="text-align:right">Sisa Pallet</th>
                <th style="text-align:center">Aksi</th>
              </tr>
              <tr style="background: rgba(108, 92, 231, 0.05);">
                <th></th>
                <th></th>
                <th><input type="text" id="flt-barcode" value="${B}" placeholder="Cari barcode..." class="form-control" style="padding:4px; font-size:11px; height:24px; min-width:80px; width:100%;"></th>
                <th></th>
                <th><input type="text" id="flt-mat" value="${e}" placeholder="Cari material..." class="form-control" style="padding:4px; font-size:11px; height:24px; min-width:80px; width:100%;"></th>
                <th><input type="text" id="flt-sup" value="${S}" placeholder="Cari supplier..." class="form-control" style="padding:4px; font-size:11px; height:24px; min-width:80px; width:100%;"></th>
                <th colspan="3"></th>
              </tr>
            </thead>
            <tbody>
              ${k.length===0?'<tr><td colspan="9" style="text-align:center; padding:var(--sp-4); color:var(--text-secondary);">Data tidak ditemukan dengan filter yang dipilih.</td></tr>':""}
              ${k.map(i=>{const t=T.has(i.id),w=i.barcodeStart&&i.barcodeEnd?`<span style="font-family:monospace;font-size:var(--fs-xs);background:rgba(108,92,231,0.10);padding:2px 6px;border-radius:4px;">${i.barcodeStart===i.barcodeEnd?i.barcodeStart:i.barcodeStart+" - "+i.barcodeEnd}</span>`:'<span style="color:var(--text-muted)">-</span>',C=i.mid?`<span style="font-family:monospace;font-size:var(--fs-xs)">${i.mid}</span>`:'<span style="color:var(--text-muted)">-</span>',g=i.timeIn?` <span style="color:var(--text-secondary);font-size:var(--fs-xs)">${PMCStore.formatTime(i.timeIn)}</span>`:"";return`
                  <tr>
                    <td style="text-align:center;"><input type="checkbox" class="chk-row" data-id="${i.id}" ${t?"checked":""} style="cursor:pointer; accent-color:var(--primary-color);" /></td>
                    <td>${C}</td>
                    <td>${w}</td>
                    <td>${PMCStore.formatDate(i.dateIn)}${g}</td>
                    <td><strong>${i.material}</strong></td>
                    <td>${i.supplier}</td>
                    <td style="text-align:right"><strong>${i.qtyPerPallet}</strong></td>
                    <td style="text-align:right"><span class="badge ${i.palletsAvailable>0?"badge-primary":"badge-danger"}">${i.palletsAvailable} Plt</span></td>
                    <td style="text-align:center; display:flex; gap:4px; justify-content:center;">
                      <button class="btn btn-secondary btn-sm" data-bc="${i.barcodeStart||""}" data-bc-end="${i.barcodeEnd||""}" data-mid="${i.mid||""}" data-qty="${i.qtyPerPallet||""}" data-mat="${i.material||""}" data-date="${i.dateIn||""}" onclick="if(window.BarcodePrinter) { window.BarcodePrinter.showModal({barcodeStart: this.dataset.bc, barcodeEnd: this.dataset.bcEnd, mid: this.dataset.mid, qty: this.dataset.qty, materialName: this.dataset.mat, dateIn: this.dataset.date}); } else { alert('BarcodePrinter not loaded'); }">Print</button>
                      <button class="btn btn-danger btn-sm action-del-btn" data-del-id="${i.id}">Hapus</button>
                    </td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        `),(f=document.getElementById("btn-add-stock"))==null||f.addEventListener("click",I),r.length>0&&setTimeout(()=>{document.querySelectorAll(".action-del-btn").forEach(H=>{H.addEventListener("click",()=>y(H.getAttribute("data-del-id")))}),document.querySelectorAll(".action-print-btn").forEach(H=>{H.addEventListener("click",A=>{window.BarcodePrinter&&window.BarcodePrinter.showModal({barcode:A.target.dataset.bc,mid:A.target.dataset.mid,qty:A.target.dataset.qty,materialName:A.target.dataset.mat,dateIn:A.target.dataset.date})})});const i=(H,A)=>{const M=document.getElementById(H);M&&(M.addEventListener("input",O=>{const j=O.target.selectionStart,R=O.target.selectionEnd;A(O.target.value),P(),setTimeout(()=>{const J=document.getElementById(H);J&&(J.focus(),J.setSelectionRange(j,R))},10)}),M.addEventListener("keydown",O=>{O.key==="Enter"&&(O.preventDefault(),P())}))};i("flt-barcode",H=>B=H),i("flt-mat",H=>e=H),i("flt-sup",H=>S=H);const t=document.getElementById("chk-selectAll"),w=document.querySelectorAll(".chk-row"),C=document.getElementById("btn-delete-selected"),g=document.getElementById("delete-count"),L=()=>{C&&g&&(T.size>0?(C.style.display="inline-block",g.textContent=T.size):C.style.display="none")};t&&t.addEventListener("change",H=>{const A=H.target.checked;w.forEach(M=>{M.checked=A;const O=M.getAttribute("data-id");A?T.add(O):T.delete(O)}),L()}),w.forEach(H=>{H.addEventListener("change",A=>{const M=A.target.checked,O=A.target.getAttribute("data-id");if(M?T.add(O):T.delete(O),t){let j=0;w.forEach(R=>{R.checked&&j++}),t.checked=j===w.length&&w.length>0}L()})}),L(),C&&C.addEventListener("click",()=>{confirm(`Yakin ingin menghapus ${T.size} rekam stok yang dipilih?`)&&c()})},50),PMCStore.off("warehouseStockChanged",P),PMCStore.on("warehouseStockChanged",P),PMCStore.off("outboundPendingChanged",P),PMCStore.on("outboundPendingChanged",P)}function I(){const o=new Set;PMCStore.skuList.forEach(p=>{p.category&&o.add(p.category)});let n='<option value="">-- Semua Kategori --</option>';Array.from(o).sort().forEach(p=>{n+=`<option value="${p}">${p}</option>`});let l='<option value="">-- Pilih Material --</option>';const a=new Set;PMCStore.bomData.forEach(p=>p.components.forEach(d=>a.add(d.name))),Array.from(a).sort().forEach(p=>{l+=`<option value="${p}">${p}</option>`});let r='<option value="">-- Pilih Supplier --</option>';PMCStore.supplierList.forEach(p=>{r+=`<option value="${p.name}">${p.code} - ${p.name}</option>`});const h=`
      <div class="form-group">
        <label class="form-label">Tanggal Masuk (FIFO)</label>
        <input type="date" id="form-ws-date" class="form-control" value="${new Date().toISOString().split("T")[0]}" required />
        <div style="font-size:11px;color:var(--text-muted);margin-top:4px">Barang tertua akan dialokasikan lebih dulu untuk produksi. Jam masuk akan dicatat otomatis.</div>
      </div>
      <div class="form-group">
        <label class="form-label">Filter Kategori SKU</label>
        <select id="form-ws-cat" class="form-control">${n}</select>
        <div style="font-size:11px;color:var(--text-muted);margin-top:4px">Opsional: Filter daftar material berdasarkan kategori SKU asal.</div>
      </div>
      <div class="form-group">
        <label class="form-label">Material</label>
        <select id="form-ws-mat" class="form-control" required>${l}</select>
      </div>
      <div class="form-group">
        <label class="form-label">Supplier</label>
        <div style="position:relative;">
          <input type="text" id="form-ws-supp-search" class="form-control" placeholder="Ketik untuk mencari supplier..." autocomplete="off" />
          <select id="form-ws-supp" class="form-control" style="margin-top:4px;" required>${r}</select>
        </div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:4px">Pilih supplier dari Master Supplier, atau ketik untuk filter.</div>
      </div>

      <div class="form-group">
        <label class="form-label">Mode Satuan Penerimaan</label>
        <div id="unit-mode-selector" style="display:flex;gap:8px;margin-bottom:8px;">
          <label style="display:flex;align-items:center;gap:6px;padding:8px 16px;border:2px solid var(--primary-color);border-radius:var(--radius-sm);cursor:pointer;background:rgba(108,92,231,0.08);font-weight:600;font-size:var(--fs-sm);">
            <input type="radio" name="unitMode" value="pallet" checked style="accent-color:var(--primary-color);" />
            Satuan / Pallet
          </label>
          <label style="display:flex;align-items:center;gap:6px;padding:8px 16px;border:2px solid var(--border-color);border-radius:var(--radius-sm);cursor:pointer;font-size:var(--fs-sm);">
            <input type="radio" name="unitMode" value="truk" style="accent-color:var(--primary-color);" />
            Per Truk
          </label>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Kapasitas Qty per Pallet</label>
        <input type="number" id="form-ws-qty" class="form-control" min="1" placeholder="Contoh: 1000" required />
      </div>
      <div class="form-group">
        <label class="form-label">Jumlah Pallet Diterima</label>
        <input type="number" id="form-ws-pallets" class="form-control" min="1" required />
      </div>

      <div id="truk-total-section" style="display:none;padding:12px;background:rgba(0,184,148,0.08);border:1px solid rgba(0,184,148,0.3);border-radius:var(--radius-sm);margin-bottom:12px;">
        <div style="font-weight:600;color:var(--text-main);margin-bottom:4px;">Total Qty Diterima (Otomatis)</div>
        <div style="font-size:1.3rem;font-weight:700;color:var(--primary-color);" id="truk-total-display">0 pcs</div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:4px;">= Qty per Pallet × Jumlah Pallet</div>
      </div>

      <div id="barcode-preview-section" style="padding:12px;background:rgba(108,92,231,0.06);border:1px solid rgba(108,92,231,0.2);border-radius:var(--radius-sm);margin-bottom:8px;">
        <div style="font-weight:600;color:var(--text-main);margin-bottom:4px;">Preview Barcode</div>
        <div style="font-family:monospace;font-size:1.1rem;font-weight:700;color:var(--primary-color);" id="barcode-preview-display">Masukkan jumlah pallet untuk melihat preview barcode</div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:4px;">Barcode otomatis di-generate berurutan per pallet.</div>
      </div>
    `;ModalComponent.open({title:"Terima Stok Baru (Inbound Eksternal)",body:h,saveText:"Simpan",onSave:()=>{var m;const p=document.getElementById("form-ws-date").value,d=document.getElementById("form-ws-mat").value,x=document.getElementById("form-ws-supp").value.trim(),E=parseInt(document.getElementById("form-ws-qty").value),b=parseInt(document.getElementById("form-ws-pallets").value),v=((m=document.querySelector('input[name="unitMode"]:checked'))==null?void 0:m.value)||"pallet";if(!p||!d||!x||isNaN(E)||isNaN(b)){ToastComponent.show("Harap isi semua kolom dengan benar","error");return}PMCStore.addWarehouseStock({dateIn:p,material:d,supplier:x,qtyPerPallet:E,palletsAvailable:b,unitMode:v}),ToastComponent.show("Stok berhasil didaftarkan ke WMS","success"),ModalComponent.close(),P()}}),setTimeout(()=>{const p=document.getElementById("form-ws-cat"),d=document.getElementById("form-ws-mat");p&&d&&p.addEventListener("change",()=>{const w=p.value;let C=new Set;if(w){const L=PMCStore.skuList.filter(H=>H.category===w).map(H=>H.id);PMCStore.bomData.forEach(H=>{L.includes(H.skuId)&&H.components.forEach(A=>C.add(A.name))})}else PMCStore.bomData.forEach(L=>L.components.forEach(H=>C.add(H.name)));let g='<option value="">-- Pilih Material --</option>';Array.from(C).sort().forEach(L=>{g+=`<option value="${L}">${L}</option>`}),d.innerHTML=g});const x=document.getElementById("form-ws-supp-search"),E=document.getElementById("form-ws-supp");x&&E&&x.addEventListener("input",()=>{const w=x.value.toLowerCase(),C=E.querySelectorAll("option");C.forEach(L=>{if(!L.value){L.style.display="";return}const H=L.textContent.toLowerCase();L.style.display=H.includes(w)?"":"none"});const g=Array.from(C).filter(L=>L.value&&L.style.display!=="none");g.length===1&&(E.value=g[0].value)});const b=document.querySelectorAll('input[name="unitMode"]'),v=document.getElementById("truk-total-section");b.forEach(w=>{w.addEventListener("change",()=>{b.forEach(C=>{const g=C.closest("label");C.checked?(g.style.borderColor="var(--primary-color)",g.style.background="rgba(108,92,231,0.08)",g.style.fontWeight="600"):(g.style.borderColor="var(--border-color)",g.style.background="transparent",g.style.fontWeight="400")}),w.value==="truk"&&w.checked?(v.style.display="block",i()):w.value==="pallet"&&w.checked&&(v.style.display="none")})});const m=document.getElementById("form-ws-qty"),f=document.getElementById("form-ws-pallets");function i(){const w=parseInt(m.value)||0,C=parseInt(f.value)||0,g=w*C,L=document.getElementById("truk-total-display");L&&(L.textContent=PMCStore.formatNumber(g)+" pcs")}function t(){const w=parseInt(f.value)||0,C=document.getElementById("barcode-preview-display");if(!C)return;if(w<=0){C.textContent="Masukkan jumlah pallet untuk melihat preview barcode",C.style.color="var(--text-muted)";return}const g=(PMCStore._barcodeCounterPeek||0)+1,L=g+w-1;C.textContent=String(g).padStart(5,"0")+" — "+String(L).padStart(5,"0")+"  ("+w+" barcode)",C.style.color="var(--primary-color)"}m&&m.addEventListener("input",()=>{i()}),f&&f.addEventListener("input",()=>{i(),t()}),t()},100)}function y(o){confirm("Yakin ingin menghapus rekam stok (batch) ini?")&&(PMCStore.deleteWarehouseStock(o),ToastComponent.show("Stok berhasil dihapus","success"))}function c(){ToastComponent.show(`Sedang menghapus ${T.size} baris stok...`,"info"),Array.from(T).forEach(o=>{PMCStore.deleteWarehouseStock(o)}),T.clear()}function s(o){const n=PMCStore.transitOutboundPending.filter(a=>a.destination==="3P1");if(n.length===0){o.innerHTML="";return}let l=`
      <div class="card" style="border: 2px solid var(--primary-color); background: rgba(108, 92, 231, 0.05); margin-bottom: var(--sp-4);">
        <h3 style="margin-bottom:var(--sp-3);display:flex;align-items:center;gap:8px;color:var(--primary-color);">
          <span style="font-size:1.2rem;"></span> Terdapat ${n.length} Antrean Penerimaan dari Area Transit (Outbound ke Gudang Packing 3P1)
        </h3>
        <table class="data-table">
          <thead>
            <tr>
              <th>Waktu Pengiriman</th>
              <th>Barcode</th>
              <th>Material</th>
              <th>Qty (Pcs)</th>
              <th style="width: 200px; text-align: center;">Aksi Penerimaan</th>
            </tr>
          </thead>
          <tbody>
    `;n.forEach(a=>{l+=`
        <tr>
          <td>${a.date} ${a.time}</td>
          <td><strong>${a.barcode}</strong></td>
          <td>${a.material}</td>
          <td>${a.pcs}</td>
          <td style="text-align: center; display: flex; gap: 8px; justify-content: center;">
            <button class="btn btn-primary btn-sm accept-btn" data-id="${a.id}" style="padding: 4px 8px; font-size: 0.8rem;">Terima Barang</button>
            <button class="btn btn-danger btn-sm reject-btn" data-id="${a.id}" style="padding: 4px 8px; font-size: 0.8rem;">Tolak</button>
          </td>
        </tr>
      `}),l+=`
          </tbody>
        </table>
      </div>
    `,o.innerHTML=l,o.querySelectorAll(".accept-btn").forEach(a=>{a.addEventListener("click",async r=>{const k=r.target.getAttribute("data-id");if(confirm("Konfirmasi penerimaan barang ke Gudang Packing (WMS)?")){const h=await PMCStore.verifyTransitOutbound(k,"accept");ToastComponent.show(h.message,h.success?"success":"danger"),P()}})}),o.querySelectorAll(".reject-btn").forEach(a=>{a.addEventListener("click",async r=>{const k=r.target.getAttribute("data-id");if(confirm("Tolak barang ini dan kembalikan truk ke Transit?")){const h=await PMCStore.verifyTransitOutbound(k,"reject");ToastComponent.show(h.message,h.success?"success":"danger"),P()}})})}return{render:P,delStock:y}})();window.WarehouseStockPage=st;const rt=(()=>{let e="",S="SH1",B=1,T=null;const P=[{id:"SH1",label:"Shift 1"},{id:"SH2",label:"Shift 2"},{id:"SH3",label:"Shift 3"}];function I(o,n,l){const a=ShiftConfig.getSlots(l)[o];if(!a)return`Group ${n}`;const r=a.find(k=>k.id===n);return r?`Group ${n} (${r.label})`:`Group ${n}`}function y(){const o=PMCStore.getUniqueDates();if(!e){const n=new Date().toISOString().split("T")[0];e=o.includes(n)?n:o[0]||n;const l=new Date,a=l.getHours(),r=l.getMinutes(),k=a*60+r;S=ShiftConfig.detectCurrentShift(e,k);const p=ShiftConfig.getSlots(e)[S]||[];B=1;for(let d=p.length-1;d>=0;d--)if(k>=p[d].startMins){B=p[d].id;break}}}async function c(){try{if(window.location.hash!=="#/warehouse/delivery")return;y(),ChartWrapper.destroyAll(),T=await PMCStore.getOrCreateDelivery(e,S,B);const n=(await PMCStore.getManualSpbs()).filter(M=>{if(M.status==="completed")return!1;const O=M.targetDate?M.targetDate.split("T")[0]:M.createdAt.split("T")[0],j=M.targetShift,R=O===e,J=O<e;if(R){const W=j?`SH${j}`:null;return!W||W===S}return J});console.log(`[WarehouseDelivery] Filtered ${n.length} manual SPBs for ${e} Shift ${S}`),T&&T.items&&(T.items=T.items.map(M=>({...M,material:M.material||M.materialName||"Unknown",required:parseFloat(M.required??M.requiredPallets??0),scanned:parseFloat(M.scanned??M.scannedPallets??0),scans:M.scans||[],details:M.details||[]}))),T||(T={id:null,status:"preparing",items:[]});const l=document.getElementById("page-content");l.innerHTML="";const a=document.createElement("div");a.className="page-enter";const r=document.createElement("div");r.className="page-header",r.style.display="flex",r.style.justifyContent="space-between",r.style.alignItems="flex-start";const k=document.createElement("div");k.innerHTML=`
        <h2 class="page-title">Request Pengiriman (Gudang -> Produksi)</h2>
        <p class="page-subtitle">Scan item untuk mempersiapkan pengiriman material ke area transit produksi</p>
      `;const h=document.createElement("div");h.style.display="flex",h.style.gap="var(--sp-2)",h.style.alignItems="center",h.style.flexWrap="wrap";const p=PMCStore.getUniqueDates(),d=document.createElement("select");d.className="filter-select",p.forEach(M=>{d.innerHTML+=`<option value="${M}" ${M===e?"selected":""}>${PMCStore.formatDate(M)}</option>`}),d.addEventListener("change",async M=>{e=M.target.value,T=await PMCStore.refreshDelivery(e,S,B),await c()});const x=document.createElement("select");x.className="filter-select",P.forEach(M=>{x.innerHTML+=`<option value="${M.id}" ${M.id===S?"selected":""}>${M.label}</option>`}),x.addEventListener("change",async M=>{S=M.target.value,T=await PMCStore.refreshDelivery(e,S,B),await c()});const E=document.createElement("select");E.className="filter-select",(ShiftConfig.getSlots(e)[S]||[]).forEach(M=>{E.innerHTML+=`<option value="${M.id}" ${M.id===B?"selected":""}>Group ${M.id} (${M.label})</option>`}),E.addEventListener("change",async M=>{B=parseInt(M.target.value),T=await PMCStore.refreshDelivery(e,S,B),await c()}),h.appendChild(d),h.appendChild(x),h.appendChild(E),r.appendChild(k),r.appendChild(h),a.appendChild(r);const v=I(S,B,e),m=document.createElement("div");m.style.cssText="display:flex;align-items:center;gap:10px;padding:10px 16px;background:var(--bg-secondary);border-radius:var(--radius-md);margin-bottom:var(--sp-4);border-left:4px solid var(--accent-color);",m.innerHTML=`
        <span style="font-size:1.2rem"></span>
        <div>
          <div style="font-weight:600;color:var(--text-main)">${v}</div>
          <div style="font-size:var(--fs-xs);color:var(--text-secondary)">
            Sinkron dengan jadwal Distribusi Bahan per Jam — ${PMCStore.formatDate(e)}
          </div>
        </div>
      `,a.appendChild(m);const f=document.createElement("div");f.style.display="grid",f.style.gridTemplateColumns="300px 1fr",f.style.gap="var(--sp-6)",f.style.alignItems="start";const i=document.createElement("div");i.className="card",i.innerHTML=`
        <h3 style="margin-bottom:var(--sp-3);display:flex;align-items:center;gap:8px;">
          <span></span> Scan Barcode Pallet
        </h3>
        <div style="background:#000;border-radius:var(--radius-md);height:180px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;margin-bottom:var(--sp-4);">
          <div style="width:80%;height:2px;background:rgba(255,50,50,0.8);box-shadow:0 0 10px red;position:absolute;top:50%;transform:translateY(-50%);animation:scanline 2s infinite alternate;"></div>
          <div style="color:rgba(255,255,255,0.3);font-size:3rem;">[|||]</div>
        </div>
      `;const t=document.createElement("div");t.className="form-group";const w=T.status!=="preparing";let C=0,g=0;(T.items||[]).forEach(M=>{C+=M.required||M.planned||0,M.scans&&M.scans.forEach(O=>{O.barcode&&PMCStore.usedBarcodes.has(O.barcode)&&g++})});const L=C>0&&g>=C||T.status==="completed";if(w){let M="";L?M='<div class="alert alert-success" style="text-align:center">Pengiriman Selesai & Diterima Transit ✅</div>':M=`<div class="alert alert-warning" style="text-align:center">
                   Barang Sedang Dikirim<br>
                   <small>Menunggu Penerimaan Area Transit (${g}/${C} Pallet)</small>
                 </div>`,t.innerHTML=M}else{const M=document.createElement("label");M.className="form-label",M.textContent="No Barcode (Scan)";const O=document.createElement("input");O.type="text",O.className="form-input",O.placeholder="100018273...",O.autocomplete="off",O.style.flex="1";const j=CameraScanner.createScanButton(O),R=document.createElement("div");R.style.cssText="display:flex; gap:8px; align-items:stretch;",R.appendChild(O),R.appendChild(j);const J=document.createElement("label");J.className="form-label",J.style.marginTop="var(--sp-3)",J.textContent="Nama Material";const W=document.createElement("input");W.type="text",W.className="form-input",W.placeholder="Karton Mocca...",W.autocomplete="off";const G=document.createElement("label");G.className="form-label",G.style.marginTop="var(--sp-3)",G.textContent="Qty (Pcs / Roll)";const K=document.createElement("input");K.type="number",K.className="form-input",K.value="",K.placeholder="Misal: 500",K.min="1";const Q=document.createElement("label");Q.className="form-label",Q.style.marginTop="var(--sp-3)",Q.textContent="Nama Supplier";const ee=document.createElement("input");ee.type="text",ee.className="form-input",ee.placeholder="PT. Sumber Jaya...",ee.autocomplete="off",ee.readOnly=!0,ee.style.backgroundColor="var(--bg-secondary)";const U=document.createElement("label");U.className="form-label",U.style.marginTop="var(--sp-3)",U.style.fontWeight="800",U.style.fontSize="1.3rem",U.style.color="var(--primary-color)",U.textContent="Dialokasikan ke Blok per Baris";const X=document.createElement("div");X.className="form-input",X.style.backgroundColor="rgba(108, 92, 231, 0.05)",X.style.border="1px dashed rgba(108, 92, 231, 0.3)",X.style.display="flex",X.style.alignItems="center",X.style.minHeight="60px",X.style.height="auto",X.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan barcode...</span>';const _=document.createElement("button");_.className="btn btn-primary",_.style.width="100%",_.style.marginTop="var(--sp-4)",_.textContent="Proses Scan / Input Manual",O.addEventListener("input",u=>{const $=u.target.value.trim();if($.length>=5){if(PMCStore.usedBarcodes.has($)){W.value="",ee.value="",K.value="",X.innerHTML='<span class="badge badge-danger">🚫 Barcode sudah pernah diterima oleh Transit</span>';return}const N=PMCStore.getWarehouseStock().find(F=>F.barcode===$||F.barcodeStart===$||F.barcodes&&F.barcodes.includes($));if(N){W.value=N.material,K.value=N.qtyPerPallet,ee.value=N.supplier;const F=PMCStore.predictTransitAllocation(N.material);F?F.isFull?(_.disabled=!0,_.textContent="Stock Over",X.innerHTML=`<span class="badge badge-danger" style="font-size:1.2rem; padding:var(--sp-2); width:100%; text-align:center;">⚠️ Transit Penuh (Dialokasikan ke B${F.blockId}.${F.rowId} - STOCK OVER)</span>`):(_.disabled=!1,_.textContent="Proses Scan / Input Manual",X.innerHTML=`<span class="badge badge-primary" style="font-size:1.6rem; padding:var(--sp-3); font-weight:800; width:100%; text-align:center;">📍 B${F.blockId}.${F.rowId}</span>`):(_.disabled=!0,X.innerHTML='<span class="badge badge-danger">⚠️ Material tidak dikonfigurasi di Blok</span>')}else W.value="",ee.value="",K.value="",X.innerHTML='<span class="badge badge-warning">⚠️ Barcode tidak ditemukan di stok gudang</span>'}else W.value="",ee.value="",K.value="",X.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan barcode...</span>'});const Z=async()=>{if(_.disabled)return;const u=O.value.trim()||"-",$=W.value.trim(),D=parseFloat(K.value)||0,N=ee.value.trim();if($&&D>0){_.disabled=!0,_.textContent="Memproses...",O.disabled=!0,W.disabled=!0;try{const F=PMCStore.predictTransitAllocation($,1);if(F&&F.isFull){_.disabled=!1,_.textContent="Proses Scan / Input Manual",O.disabled=!1,W.disabled=!1,ToastComponent.show(`Kapasitas Transit Penuh (Stock Over) untuk B${F.blockId}.${F.rowId}. Pallet tidak dapat diproses.`,"danger",5e3);return}const z=F?F._originalRowId:null,q=await PMCStore.scanDeliveryItem(T.id,$,u,D,N,z);if(q.success){if(u!=="-"){let Y="";F&&(Y=`
Alokasi: B${F.blockId}.${F.rowId}`),ToastComponent.show(`${q.message}
Barcode: ${u}${Y}`,"success",6e3)}else ToastComponent.show(q.message,"success");q.isCompleted&&ToastComponent.show("Semua item telah siap! Barang sedang dikirim.","success",5e3),await c()}else ToastComponent.show(q.message,"danger")}catch{ToastComponent.show("Gagal menghubungi server","danger")}finally{_.disabled=!1,_.textContent="Proses Scan / Input Manual",O.disabled=!1,W.disabled=!1,O.value="",W.value="",K.value="",ee.value="",X.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan barcode...</span>',O.focus()}}else $&&ToastComponent.show("Masukkan Qty (Pcs/Roll) yang valid","warning")};O.addEventListener("keydown",u=>{u.key==="Enter"&&W.focus()}),W.addEventListener("keydown",u=>{u.key==="Enter"&&Z()}),_.addEventListener("click",Z),t.appendChild(M),t.appendChild(R),t.appendChild(J),t.appendChild(W),t.appendChild(G),t.appendChild(K),t.appendChild(Q),t.appendChild(ee),t.appendChild(U),t.appendChild(X),t.appendChild(_);const te=document.createElement("div");te.style.fontSize="var(--fs-xs)",te.style.color="var(--text-muted)",te.style.marginTop="var(--sp-2)",te.innerHTML="Scan ke No Barcode, lalu arahkan kursor ke Nama Material dan enter.",t.appendChild(te),setTimeout(()=>O.focus(),100)}i.appendChild(t),f.appendChild(i);const H=document.createElement("div");if(H.className="card",H.style.minHeight="400px",H.innerHTML=`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--sp-4);border-bottom:1px solid var(--border-color);padding-bottom:var(--sp-2);">
          <h3 style="margin:0;">Daftar Kebutuhan Pengiriman</h3>
          <span class="badge badge-primary">${v}</span>
        </div>
      `,T.items.length===0)H.innerHTML+='<div class="empty-state"><div class="empty-state-icon">✅</div><div class="empty-state-text">Tidak ada kebutuhan pengiriman untuk jadwal / grup ini.</div></div>';else{const M=document.createElement("div");M.style.display="flex",M.style.flexDirection="column",M.style.gap="var(--sp-3)",T.items.forEach(O=>{const j=O.scanned>=O.required,R=Math.min(100,Math.round(O.scanned/O.required*100)),J=document.createElement("div");J.style.background="var(--bg-secondary)",J.style.padding="12px",J.style.borderRadius="var(--radius-md)",J.style.borderLeft=`4px solid ${j?"var(--success-color)":"var(--accent-color)"}`;const W=O.details&&O.details.length>0?O.details[0].qty:PMCStore.getPalletQty(O.material)||1,G=PMCStore.getMaterialUOM(O.material);let K=0;O.scans&&O.scans.length>0?K=O.scans.reduce((X,_)=>X+(_.pcs||0),0):K=Math.round(O.scanned*W);let Q="";if(O.details&&O.details.length>0){const X=O.details.reduce((Z,te)=>Z+te.qty,0),_={};O.details.forEach(Z=>{const te=`${Z.supplier}|${Z.qty}`;_[te]||(_[te]={supplier:Z.supplier,qty:Z.qty,count:0}),_[te].count++}),Q=`<div><div style="font-size:var(--fs-xs);color:var(--primary-color);margin-top:2px;">Target: ${X} ${G} (${K} Scanned)</div>`,Q+='<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;justify-content:flex-end;">',Object.values(_).forEach(Z=>{const te=Z.supplier==="Aktual Gudang"?"var(--success-color)":Z.supplier==="Master Data"?"var(--text-muted)":"var(--accent-color)";Q+=`<span style="font-size:10px;padding:2px 6px;border-radius:4px;background:var(--bg-secondary);color:${te};border:1px solid ${te};white-space:nowrap">Tarik ${Z.count} Plt - <strong>${Z.supplier}</strong> (@${Z.qty})</span>`}),Q+="</div></div>"}else Q=`<div style="font-size:var(--fs-xs);color:var(--primary-color);margin-top:2px;">Target: ${Math.round(O.required*W)} ${G} (${K} Scanned)</div>`;let ee=PMCStore.formatDecimal(O.scanned,2);ee.endsWith(".00")&&(ee=parseInt(ee));let U="";O.scans&&O.scans.length>0&&(U=`<div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:4px;">${O.scans.map(_=>`<span style="font-size:10px;padding:2px 6px;border-radius:4px;background:var(--bg-main);color:var(--text-secondary);border:1px solid var(--border-color);white-space:nowrap;">🏷️ ${_.barcode}</span>`).join("")}</div>`),J.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;">
              <div style="flex:1;">
                <div style="font-weight:600;font-size:var(--fs-lg);">${O.material}</div>
                ${(()=>{if(O.details&&O.details.length>0){const X={};return O.details.forEach(Z=>{X[Z.supplier]||(X[Z.supplier]={count:0,qty:Z.qty}),X[Z.supplier].count++}),`<div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:4px;">${Object.entries(X).map(([Z,te])=>{const u=Z==="Aktual Gudang"?"#00e676":Z==="Master Data"?"#a0aec0":"#00c3ff";return`<span style="display:inline-flex;align-items:center;gap:4px;font-size:0.75rem;padding:3px 8px;border-radius:6px;background:rgba(0,0,0,0.3);color:${u};border:1px solid ${u};margin-right:4px;">🏢 <strong>${Z}</strong> (${te.count} plt × ${te.qty} pcs)</span>`}).join("")}</div>`}else{const X=PMCStore.getSupplierForMaterial(O.material);return X&&X!=="-"?`<div style="margin-top:4px;"><span style="font-size:0.75rem;padding:3px 8px;border-radius:6px;background:rgba(0,0,0,0.3);color:#00c3ff;border:1px solid rgba(0,195,255,0.3);">🏢 <strong>${X}</strong></span></div>`:""}})()}
              </div>
              <div style="font-size:var(--fs-sm);color:var(--text-secondary);text-align:right;min-width:120px;">
                ${j?'<span style="color:var(--success-color)">Lengkap</span>':`${ee} / ${O.required} Pallet`}
                ${Q}
              </div>
            </div>
            <div style="height:6px;background:var(--bg-main);border-radius:3px;overflow:hidden;">
              <div style="height:100%;width:${R}%;background:${j?"var(--success-color)":"var(--accent-color)"};transition:width 0.3s ease;"></div>
            </div>
            ${U}
          `,M.appendChild(J)}),H.appendChild(M)}f.appendChild(H);const A=document.createElement("div");if(A.className="card",A.style.gridColumn="1 / -1",A.style.border="2px dashed var(--accent-color)",A.style.background="rgba(108, 92, 231, 0.05)",A.innerHTML=`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--sp-4);border-bottom:1px solid var(--accent-color);padding-bottom:var(--sp-2);">
          <h3 style="margin:0;">Permintaan Manual (PPIC) — Perlu Disiapkan</h3>
          <span class="badge badge-accent">Prioritas Manual</span>
        </div>
      `,n.length===0)A.innerHTML+='<div class="empty-state" style="padding:var(--sp-4);"><div class="empty-state-text">Tidak ada permintaan manual aktif untuk tanggal ini.</div></div>';else{const M=document.createElement("div");M.style.display="grid",M.style.gridTemplateColumns="repeat(auto-fill, minmax(400px, 1fr))",M.style.gap="var(--sp-4)",n.forEach(O=>{O.items.forEach(j=>{if(j.status==="completed")return;const R=document.createElement("div");R.className="glass-card",R.style.padding="16px",R.style.display="flex",R.style.justifyContent="space-between",R.style.alignItems="center",R.style.borderLeft="4px solid var(--accent-color)",R.innerHTML=`
              <div style="flex:1;">
                <div style="font-size:var(--fs-xs); color:var(--text-secondary); margin-bottom:4px;">${O.spbNumber} — ${O.requestedBy}</div>
                <div style="font-weight:700; font-size:1.1rem; color:var(--text-main);">${j.materialName}</div>
                <div style="font-size:var(--fs-sm); color:var(--accent-light);">Diminta: <strong>${j.qtyPallets} Palet</strong> ${j.qtyPcs?`(@${j.qtyPcs} pcs)`:""}</div>
                <div style="font-size:var(--fs-xs); color:var(--text-muted); margin-top:4px;">Alasan: ${O.reason||"-"}</div>
              </div>
              <button class="btn btn-primary btn-process-manual" data-item-id="${j.id}" data-material="${j.materialName}" data-pcs="${j.qtyPcs||""}">🔍 Scan & Kirim</button>
            `,M.appendChild(R)})}),A.appendChild(M)}a.appendChild(f),a.appendChild(A),l.appendChild(a),document.querySelectorAll(".btn-process-manual").forEach(M=>{M.addEventListener("click",()=>{const O=M.getAttribute("data-item-id"),j=M.getAttribute("data-material"),R=M.getAttribute("data-pcs");s(O,j,R)})}),TopbarComponent.render("/warehouse/delivery")}catch(o){console.error("WarehouseDeliveryPage render error:",o);const n=document.getElementById("page-content");n.innerHTML=`<div style="padding:40px;text-align:center;">
        <div style="font-size:2rem;margin-bottom:16px;"></div>
        <div style="color:var(--danger-color);font-weight:600;margin-bottom:8px;">Terjadi Kesalahan</div>
        <div style="color:var(--text-muted);font-size:var(--fs-sm);">${o.message}</div>
      </div>`}}PMCStore.on("deliveryChanged",()=>{var n;(((n=document.getElementById("page-content").querySelector(".page-header h2"))==null?void 0:n.textContent)||"").includes("Request Pengiriman")});function s(o,n,l){const a=document.createElement("div");a.style.cssText="position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.7);z-index:9999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px);";const r=document.createElement("div");r.className="card",r.style.cssText="width:420px;max-width:90vw;box-shadow:0 20px 60px rgba(0,0,0,0.5); border:1px solid var(--accent-color);",r.innerHTML=`
      <h3 style="margin-bottom:var(--sp-4);display:flex;align-items:center;gap:8px;">
        <span></span> Scan Barcode — SPB Manual
      </h3>
      <div style="background:var(--bg-secondary);padding:12px;border-radius:var(--radius-md);margin-bottom:var(--sp-4);border-left:3px solid var(--accent-color);">
        <div style="font-weight:700;font-size:1.1rem;">${n}</div>
      </div>
      <div class="form-group">
        <label class="form-label">No Barcode</label>
        <input type="text" id="modal-barcode" class="form-input" placeholder="Scan barcode pallet..." autofocus />
      </div>
      <div class="form-group">
        <label class="form-label">Qty (Pcs)</label>
        <input type="number" id="modal-pcs" class="form-input" value="${l}" placeholder="Jumlah pcs per pallet" />
      </div>
      <div class="form-group">
        <label class="form-label">Supplier</label>
        <input type="text" id="modal-supplier" class="form-input" placeholder="Nama supplier" readonly style="background:var(--bg-secondary);" />
      </div>
      <div id="modal-allocation" style="margin-top:var(--sp-2); margin-bottom:var(--sp-4);"></div>
      <div style="display:flex;gap:var(--sp-3);justify-content:flex-end;">
        <button id="modal-cancel" class="btn btn-secondary">Batal</button>
        <button id="modal-submit" class="btn btn-primary" disabled>Proses & Kirim</button>
      </div>
    `,a.appendChild(r),document.body.appendChild(a);const k=r.querySelector("#modal-barcode"),h=r.querySelector("#modal-pcs"),p=r.querySelector("#modal-supplier"),d=r.querySelector("#modal-allocation"),x=r.querySelector("#modal-submit");k.addEventListener("input",()=>{const b=k.value.trim();if(b.length>=5){if(PMCStore.usedBarcodes.has(b)){d.innerHTML='<span class="badge badge-danger">🚫 Barcode sudah pernah dipakai</span>',x.disabled=!0;return}const m=PMCStore.getWarehouseStock().find(f=>f.barcode===b||f.barcodeStart===b);if(m){h.value||(h.value=m.qtyPerPallet||""),p.value=m.supplier||"";const f=PMCStore.predictTransitAllocation(n);f?(d.innerHTML=`<div class="badge badge-primary" style="width:100%; text-align:center; font-size:1.2rem;">📍 B${f.blockId}.${f.rowId}</div>`,x.disabled=!1):(d.innerHTML='<div class="badge badge-danger">⚠️ Mapping Line tidak ditemukan</div>',x.disabled=!0)}else d.innerHTML='<span class="badge badge-warning">⚠️ Barcode tidak ditemukan di WMS</span>',x.disabled=!0}});const E=async()=>{if(x.disabled)return;const b=k.value.trim(),v=parseFloat(h.value)||0,m=p.value.trim();if(v<=0){ToastComponent.show("Masukkan qty yang valid","warning");return}x.disabled=!0,x.textContent="Memproses...";try{const f=await PMCStore.scanManualSpbItem(o,b,v,m);f.success?(ToastComponent.show(f.message,"success"),document.body.removeChild(a),await c()):(ToastComponent.show(f.message,"danger"),x.disabled=!1,x.textContent="✅ Proses & Kirim")}catch{ToastComponent.show("Gagal menghubungi server","danger"),x.disabled=!1,x.textContent="✅ Proses & Kirim"}};k.addEventListener("keydown",b=>{b.key==="Enter"&&h.focus()}),h.addEventListener("keydown",b=>{b.key==="Enter"&&E()}),x.addEventListener("click",E),r.querySelector("#modal-cancel").addEventListener("click",()=>document.body.removeChild(a)),setTimeout(()=>k.focus(),100)}return{render:c}})();window.WarehouseDeliveryPage=rt;const it=(()=>{let e=[],S=null,B="3P2";const T=[{id:"3F2",label:"Produksi 3IN1 (3F2)"},{id:"3P2",label:"Gudang Packing 3IN1 (3P2)"}];function P(){if(window.location.hash!=="#/warehouse/outbound")return;ChartWrapper.destroyAll();const y=document.getElementById("page-content");y.innerHTML="";const c=document.createElement("div");c.className="page-enter";const s=document.createElement("div");s.className="page-header",s.innerHTML=`
      <div>
        <h2 class="page-title">Pengeluaran Gudang (Outbound)</h2>
        <p class="page-subtitle">Scan barcode pallet dari gudang untuk dikirim langsung ke 3F2 atau 3P2</p>
      </div>
    `,c.appendChild(s);const o=document.createElement("div");o.style.display="grid",o.style.gridTemplateColumns="320px 1fr",o.style.gap="var(--sp-6)",o.style.alignItems="start";const n=document.createElement("div");n.className="card";const l=document.createElement("h3");l.style.marginBottom="var(--sp-3)",l.style.display="flex",l.style.alignItems="center",l.style.gap="8px",l.innerHTML="<span>🔍</span> Scan Barcode Keluar",n.appendChild(l);const a=document.createElement("div");a.className="form-group",a.innerHTML='<label class="form-label">Tujuan Pengeluaran</label>';const r=document.createElement("select");r.className="form-input",r.style.marginBottom="var(--sp-3)",T.forEach(C=>{r.innerHTML+=`<option value="${C.id}" ${C.id===B?"selected":""}>${C.label}</option>`}),r.addEventListener("change",C=>{B=C.target.value}),a.appendChild(r);const k=document.createElement("div");k.style.cssText="background:#000;border-radius:var(--radius-md);height:120px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;margin-bottom:var(--sp-4);",k.innerHTML=`
      <div style="width:80%;height:2px;background:rgba(255,50,50,0.8);box-shadow:0 0 10px red;position:absolute;top:50%;transform:translateY(-50%);animation:scanline 2s infinite alternate;"></div>
      <div style="color:rgba(255,255,255,0.3);font-size:2.5rem;">[|||]</div>
    `;const h=document.createElement("div");h.className="form-group";const p=document.createElement("label");p.className="form-label",p.textContent="No Barcode Gudang (Scan)";const d=document.createElement("input");d.type="text",d.className="form-input",d.placeholder="Scan barcode disini...",d.autocomplete="off",d.style.flex="1";const x=CameraScanner.createScanButton(d),E=document.createElement("div");E.style.cssText="display:flex; gap:8px; align-items:stretch;",E.appendChild(d),E.appendChild(x);const b=document.createElement("label");b.className="form-label",b.style.marginTop="var(--sp-3)",b.textContent="Nama Material",S=document.createElement("input"),S.type="text",S.className="form-input",S.readOnly=!0,S.style.backgroundColor="var(--bg-secondary)";const v=document.createElement("label");v.className="form-label",v.style.marginTop="var(--sp-3)",v.style.color="var(--warning-color)",v.textContent="Status Barcode";const m=document.createElement("div");m.className="form-input",m.style.backgroundColor="rgba(253, 203, 110, 0.05)",m.style.border="1px dashed rgba(253, 203, 110, 0.4)",m.style.display="flex",m.style.alignItems="center",m.style.minHeight="50px",m.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan...</span>';const f=document.createElement("button");f.className="btn btn-primary",f.style.width="100%",f.style.marginTop="var(--sp-4)",f.textContent="Proses Pengeluaran",d.addEventListener("input",C=>{const g=C.target.value.trim();if(g.length>=5){const L=PMCStore.warehouseInventory.find(H=>H.barcode===g);L?(S.value=L.material||L.materialName||"Unknown Material",m.innerHTML='<span class="badge badge-success" style="font-size:1.1rem; padding:var(--sp-2); width:100%; text-align:center;">✅ Barcode Valid di Gudang</span>'):(S.value="",m.innerHTML='<span class="badge badge-danger">❌ Barcode tidak ditemukan di stok Gudang</span>')}else S.value="",m.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan...</span>'});const i=async()=>{const C=d.value.trim(),g=S.value.trim();if(C&&g){f.disabled=!0,f.textContent="Memproses...";const L=await PMCStore.requestWarehouseOutbound(C,B),H=new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit",second:"2-digit"});e.unshift({time:H,barcode:C,material:g,destination:B,success:L.success,message:L.message}),e.length>50&&e.pop(),L.success?ToastComponent.show(L.message,"success"):ToastComponent.show(L.message,"danger"),d.value="",S.value="",m.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan...</span>',d.focus(),f.disabled=!1,f.textContent="Proses Pengeluaran",I()}else ToastComponent.show("Scan barcode terlebih dahulu","warning")};d.addEventListener("keydown",C=>{C.key==="Enter"&&i()}),f.addEventListener("click",i),h.appendChild(a),h.appendChild(k),h.appendChild(p),h.appendChild(E),h.appendChild(b),h.appendChild(S),h.appendChild(v),h.appendChild(m),h.appendChild(f),n.appendChild(h),o.appendChild(n);const t=document.createElement("div");t.className="card",t.style.minHeight="600px",t.style.display="flex",t.style.flexDirection="column",t.innerHTML='<h3 style="margin-bottom:var(--sp-3);padding-bottom:var(--sp-2);border-bottom:1px solid var(--border-color);">📜 Log Pengeluaran Gudang</h3>';const w=document.createElement("div");w.id="scan-logs-container",w.style.flex="1",w.style.display="flex",w.style.flexDirection="column",w.style.gap="var(--sp-2)",w.style.overflowY="auto",t.appendChild(w),o.appendChild(t),c.appendChild(o),y.appendChild(c),I(),setTimeout(()=>{d&&d.focus()},100),TopbarComponent.render("/warehouse/outbound")}function I(){const y=document.getElementById("scan-logs-container");if(y){if(e.length===0){y.innerHTML='<div style="text-align:center;color:var(--text-muted);padding:var(--sp-4);font-size:var(--fs-sm);">Belum ada aktivitas scan keluar pada sesi ini.</div>';return}y.innerHTML=e.map(c=>`
      <div style="background:var(--bg-secondary);padding:var(--sp-2) var(--sp-3);border-left:4px solid ${c.success?"var(--primary-color)":"var(--danger-color)"};border-radius:var(--radius-sm);display:flex;flex-direction:column;gap:4px;">
        <div style="display:flex;justify-content:space-between;font-size:var(--fs-xs);color:var(--text-muted);">
          <span>⏱ ${c.time}</span>
          <span style="font-weight:600;color:${c.success?"var(--primary-color)":"var(--danger-color)"}">${c.success?"✅ TERKIRIM":"❌ GAGAL"}</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
            <div style="font-weight:600;font-size:var(--fs-sm);">${c.barcode} <span style="font-weight:normal;color:var(--text-secondary)">— ${c.material}</span></div>
            <span class="badge badge-accent" style="font-size:0.6rem">Ke: ${c.destination}</span>
        </div>
        <div style="font-size:var(--fs-xs);color:var(--success-color);">${c.message}</div>
      </div>
    `).join("")}}return{render:P}})();window.WarehouseOutboundPage=it;const lt=(()=>{let e=[],S=null,B=null;function T(){if(window.location.hash!=="#/transit/inbound")return;ChartWrapper.destroyAll();const s=document.getElementById("page-content");s.innerHTML="";const o=document.createElement("div");o.className="page-enter";const n=document.createElement("div");n.className="page-header",n.innerHTML=`
      <div>
        <h2 class="page-title">Penerimaan Area Transit (Inbound)</h2>
        <p class="page-subtitle">Scan barcode muatan dari gudang untuk memasukkan stok ke area transit blok</p>
      </div>
    `,o.appendChild(n);const l=document.createElement("div");l.style.display="grid",l.style.gridTemplateColumns="300px 1fr",l.style.gap="var(--sp-6)",l.style.alignItems="start";const a=document.createElement("div");a.className="card",a.innerHTML=`
      <h3 style="margin-bottom:var(--sp-3);display:flex;align-items:center;gap:8px;">
        <span></span> Scan Barcode
      </h3>
      <div style="background:#000;border-radius:var(--radius-md);height:180px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;margin-bottom:var(--sp-4);">
        <div style="width:80%;height:2px;background:rgba(255,50,50,0.8);box-shadow:0 0 10px red;position:absolute;top:50%;transform:translateY(-50%);animation:scanline 2s infinite alternate;"></div>
        <div style="color:rgba(255,255,255,0.3);font-size:3rem;">[|||]</div>
      </div>
      <style>
        @keyframes scanline {
          0% { top: 20%; }
          100% { top: 80%; }
        }
      </style>
    `;const r=document.createElement("div");r.className="form-group";const k=document.createElement("label");k.className="form-label",k.textContent="No Barcode (Scan)";const h=document.createElement("input");h.type="text",h.className="form-input",h.placeholder="100018273...",h.autocomplete="off",h.style.flex="1";const p=CameraScanner.createScanButton(h),d=document.createElement("div");d.style.cssText="display:flex; gap:8px; align-items:stretch;",d.appendChild(h),d.appendChild(p);const x=document.createElement("label");x.className="form-label",x.style.marginTop="var(--sp-3)",x.textContent="Nama Material",B=document.createElement("input"),B.type="text",B.className="form-input",B.placeholder="Karton Mocca...",B.autocomplete="off",B.readOnly=!0,B.style.backgroundColor="var(--bg-secondary)";const E=document.createElement("label");E.className="form-label",E.style.marginTop="var(--sp-3)",E.textContent="Nama Supplier";const b=document.createElement("input");b.type="text",b.className="form-input",b.placeholder="PT. Sumber Jaya...",b.autocomplete="off",b.readOnly=!0,b.style.backgroundColor="var(--bg-secondary)";const v=document.createElement("label");v.className="form-label",v.style.marginTop="var(--sp-3)",v.style.fontWeight="800",v.style.fontSize="1.3rem",v.style.color="var(--primary-color)",v.textContent="Dialokasikan ke Blok per Baris (Otomatis)";const m=document.createElement("div");m.className="form-input",m.style.backgroundColor="rgba(108, 92, 231, 0.05)",m.style.border="1px dashed rgba(108, 92, 231, 0.3)",m.style.display="flex",m.style.alignItems="center",m.style.minHeight="60px",m.style.height="auto",m.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan barcode...</span>';const f=document.createElement("label");f.className="form-label",f.style.marginTop="var(--sp-3)",f.textContent="Qty Aktual (Pcs / Roll)";const i=document.createElement("input");i.type="number",i.className="form-input",i.placeholder="Misal: 500",i.min="1";const t=document.createElement("button");t.className="btn btn-primary",t.style.width="100%",t.style.marginTop="var(--sp-4)",t.textContent="Proses Penerimaan",h.addEventListener("input",async O=>{const j=O.target.value.trim();if(j.length>=5){if(PMCStore.usedBarcodes.has(j)){B.value="",b.value="",i.value="",m.innerHTML='<span class="badge badge-danger">🚫 Barcode sudah pernah diterima</span>';return}const R=await PMCStore.isBarcodeInActiveDelivery(j);if(R&&R.item){const J=R.item.materialName||R.item.material,W=R.scan;if(B.value=J,b.value=W.supplier||"",i.value="",W.targetBlockRowId){const G=PMCStore.getTransitInfo();let K="?",Q="?";if(G&&G.blocks)for(const ee of G.blocks)for(const U of ee.rows)U.id===W.targetBlockRowId&&(K=ee.blockCode!==void 0?ee.blockCode:ee.id,Q=U.rowNumber!==void 0?U.rowNumber:U.id);t.disabled=!1,t.textContent="Proses Penerimaan",m.innerHTML=`<span class="badge badge-primary" style="font-size:1.6rem; padding:var(--sp-3); font-weight:800; width:100%; text-align:center;">📍 BAWA KE B${K}.${Q}</span>`}else{const G=PMCStore.predictTransitAllocation(J);G?G.isFull?(t.disabled=!0,t.textContent="Stock Over",m.innerHTML=`<span class="badge badge-danger" style="font-size:1.2rem; padding:var(--sp-2); width:100%; text-align:center;">⚠️ Kapasitas Penuh (Dialokasikan ke B${G.blockId}.${G.rowId} - STOCK OVER)</span>`):(t.disabled=!1,t.textContent="Proses Penerimaan",m.innerHTML=`<span class="badge badge-primary" style="font-size:1.6rem; padding:var(--sp-3); font-weight:800; width:100%; text-align:center;">📍 B${G.blockId}.${G.rowId}</span>`):(t.disabled=!0,m.innerHTML='<span class="badge badge-danger">⚠️ Material tidak dikonfigurasi di Blok</span>')}}else{const J=await PMCStore.isBarcodeInActiveManualSpb(j);if(J&&J.item){const W=J.item.materialName;if(B.value=W,b.value=J.supplier||"-",i.value="",t.disabled=!1,t.textContent="Terima SPB Manual",J.targetBlockRowId){const G=PMCStore.getTransitInfo();let K="?",Q="?";(G.blocks||[]).forEach(ee=>{ee.rows.forEach(U=>{U.id===J.targetBlockRowId&&(K=ee.blockCode||ee.id,Q=U.rowNumber||U.id)})}),m.innerHTML=`<span class="badge badge-accent" style="font-size:1.6rem; padding:var(--sp-3); font-weight:800; width:100%; text-align:center;">📋 SPB: B${K}.${Q}</span>`}else m.innerHTML=`<span class="badge badge-accent" style="width:100%;text-align:center;">📋 SPB Manual (${J.item.spb.spbNumber})</span>`}else B.value="",b.value="",i.value="",m.innerHTML='<span class="badge badge-danger">❌ Barcode tidak terdaftar (Delivery/Manual SPB)</span>'}}else B.value="",b.value="",i.value="",m.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan barcode...</span>'});let w=!1;const C=async()=>{if(w)return;const O=h.value.trim(),j=B.value.trim(),R=parseFloat(i.value)||0;if(b.value.trim(),O&&j&&R>0){w=!0,t.disabled=!0,h.disabled=!0,i.disabled=!0,t.textContent="Memproses...";try{const J=await PMCStore.isBarcodeInActiveDelivery(O);if(J&&J.delivery){const W=J.delivery.id;if(S&&S!==W&&(e=[]),S=W,J.scan&&J.scan.pcs&&parseFloat(J.scan.pcs)!==R){ToastComponent.show("Coba cek kembali jumlahnya sampai Qty nya sama dengan jumlah Qty dari gudang","warning"),i.value="",i.focus();return}await P(j,R,O,"delivery"),h.value="",B.value="",b.value="",i.value="",m.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan barcode...</span>',h.focus()}else{const W=await PMCStore.isBarcodeInActiveManualSpb(O);if(W){if(W.pcs&&parseFloat(W.pcs)!==R){ToastComponent.show("Qty tidak sesuai dengan data dispatch gudang","warning"),i.value="",i.focus();return}const G=await PMCStore.receiveManualSpbScan(O,R);if(G.success){ToastComponent.show(G.message,"success");const K=new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit",second:"2-digit"});e.unshift({time:K,material:`${O} - ${j}`,success:!0,message:`SPB Manual Diterima: ${G.message}`}),h.value="",B.value="",b.value="",i.value="",m.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan barcode...</span>',h.focus()}else ToastComponent.show(G.message,"danger");I()}else ToastComponent.show("Barcode tidak ditemukan di pengiriman aktif maupun SPB Manual.","danger")}}finally{w=!1,t.disabled=!1,h.disabled=!1,i.disabled=!1,t.textContent="Proses Penerimaan"}}else ToastComponent.show("Mohon lengkapi Barcode, Material dan Qty","warning")};h.addEventListener("keydown",O=>{O.key==="Enter"&&i.focus()}),i.addEventListener("keydown",O=>{O.key==="Enter"&&C()}),t.addEventListener("click",C),r.appendChild(k),r.appendChild(d),r.appendChild(x),r.appendChild(B),r.appendChild(E),r.appendChild(b),r.appendChild(v),r.appendChild(m),r.appendChild(f),r.appendChild(i),r.appendChild(t),a.appendChild(r);const g=document.createElement("div");g.style.fontSize="var(--fs-xs)",g.style.color="var(--text-muted)",g.style.marginTop="var(--sp-2)",g.innerHTML="Scan ke No Barcode, lalu ketik Qty manual dan Enter.",a.appendChild(g),l.appendChild(a);const L=document.createElement("div");L.className="card",L.style.minHeight="650px",L.style.display="flex",L.style.flexDirection="column",L.innerHTML='<h3 style="margin-bottom:var(--sp-3);padding-bottom:var(--sp-2);border-bottom:1px solid var(--border-color);">📜 Log Sesi Scan</h3>';const H=document.createElement("div");H.id="scan-logs-container",H.style.flex="1",H.style.display="flex",H.style.flexDirection="column",H.style.gap="var(--sp-2)",H.style.overflowY="auto",H.style.maxHeight="550px",L.appendChild(H),l.appendChild(L);const A=document.createElement("div");A.id="active-deliveries-container",A.style.gridColumn="1 / -1",l.appendChild(A);const M=document.createElement("div");M.id="pending-returns-container",M.style.gridColumn="1 / -1",l.appendChild(M),o.appendChild(l),s.appendChild(o),I(),y(),c(),PMCStore.off("returnsChanged",c),PMCStore.on("returnsChanged",c),PMCStore.off("deliveryChanged",y),PMCStore.on("deliveryChanged",y),PMCStore.off("warehouseStockChanged",y),PMCStore.on("warehouseStockChanged",y),setTimeout(()=>{const O=a.querySelector("input");O&&O.focus()},100),TopbarComponent.render("/transit/inbound")}async function P(s,o,n="-"){const l=new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit",second:"2-digit"});if(!PMCStore.getPalletQty(s)){e.unshift({time:l,material:s,success:!1,message:"Material tidak valid atau kapasitas pallet belum diatur"}),e.length>50&&e.pop(),ToastComponent.show("Ditolak! Material tidak valid","danger"),I();return}const r=await PMCStore.receiveAndConsumeWMS(s,o,n);let k="";r.success&&n!=="-"&&(r.deliveryCompleted?k='<br/><span style="color:var(--primary-color)"><b>📦 Pengiriman Selesai!</b> Semua pallet pada group aktif telah tercapai.</span>':r.remainingPallets!==void 0&&(k=`<br/><span style="color:var(--warning-color)"><b>⏳ Sisa ${r.remainingPallets} Pallet</b> belum masuk.</span>`)),e.unshift({time:l,material:n==="-"?s:`${n} - ${s}`,success:r.success,message:r.success?`Sesuai (${o} ${PMCStore.getMaterialUOM(s)}). ${r.message}${k}`:r.message}),e.length>50&&e.pop(),r.success?ToastComponent.show("Berhasil! "+r.message,"success"):ToastComponent.show("Ditolak! "+r.message,"danger"),I()}function I(){const s=document.getElementById("scan-logs-container");if(s){if(e.length===0){s.innerHTML='<div style="text-align:center;color:var(--text-muted);padding:var(--sp-4);font-size:var(--fs-sm);">Belum ada aktivitas scan pada sesi ini.</div>';return}s.innerHTML=e.map(o=>`
      <div style="background:var(--bg-secondary);padding:var(--sp-2) var(--sp-3);border-left:4px solid ${o.success?"var(--success-color)":"var(--danger-color)"};border-radius:var(--radius-sm);display:flex;flex-direction:column;gap:4px;">
        <div style="display:flex;justify-content:space-between;font-size:var(--fs-xs);color:var(--text-muted);">
          <span>⏱ ${o.time}</span>
          <span style="font-weight:600;color:${o.success?"var(--success-color)":"var(--danger-color)"}">${o.success?"✅ ACCEPTED":"❌ REJECTED"}</span>
        </div>
        <div style="font-weight:600;font-size:var(--fs-sm);">Bcd: ${o.material}</div>
        <div style="font-size:var(--fs-xs);color:var(--text-secondary);">${o.message}</div>
      </div>
    `).join("")}}function y(){const s=document.getElementById("active-deliveries-container");if(!s)return;const o=PMCStore.getActiveDeliveries().filter(l=>l.status==="delivering");if(o.length===0){s.innerHTML="";return}let n=`
      <div class="card" style="border: 2px solid var(--primary-color); background: rgba(108, 92, 231, 0.05); margin-top: var(--sp-4);">
        <h3 style="margin-bottom:var(--sp-3);display:flex;align-items:center;gap:8px;color:var(--primary-color);">
          <span style="font-size:1.2rem;"></span> Progress Pengiriman Aktif (Inbound Transit)
        </h3>
        <div style="display:flex; flex-direction:column; gap:var(--sp-3);">
    `;o.forEach(l=>{let a=0,r=0,k=[];l.items.forEach(d=>{let x=d.required||d.planned||0;a+=x;let E=0;d.scans&&d.scans.forEach(b=>{b.barcode&&PMCStore.usedBarcodes.has(b.barcode)&&E++}),r+=E,k.push(`${d.materialName||d.material} (${E}/${x})`)});let h=a-r,p=a>0&&h<=0;n+=`
        <div style="background:var(--bg-card); padding:var(--sp-3); border:1px solid var(--border-color); border-radius:var(--radius-sm);">
          <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
            <div style="font-weight:700;">Pengiriman: ${l.shiftKey?l.shiftKey.toUpperCase():""} - Ke ${l.slotId||"?"} <span style="font-size:var(--fs-xs); color:var(--text-secondary); font-weight:normal;">/ ${PMCStore.formatDate(l.date)}</span></div>
            <div style="font-size:var(--fs-sm); font-weight:600; color:${p?"var(--success-color)":"var(--warning-color)"};">
              ${p?"Selesai":` ${h} Pallet Belum Masuk`}
            </div>
          </div>
          <div style="font-size:var(--fs-sm); display:flex; justify-content:space-between; align-items:flex-end;">
            <div style="color:var(--text-secondary);">
              ${k.join("<br>")}
            </div>
            <div style="font-weight:700; font-size:1.1rem; color:var(--primary-color);">
              <span style="font-size:var(--fs-xs); color:var(--text-muted); font-weight:normal;">Masuk:</span> 
              ${r} / ${a}
            </div>
          </div>
          <div style="margin-top:8px; height:6px; background:var(--bg-secondary); border-radius:3px; overflow:hidden;">
            <div style="height:100%; width:${a>0?r/a*100:0}%; background: ${p?"var(--success-color)":"var(--primary-color)"}; transition:width 0.3s;"></div>
          </div>
        </div>
      `}),n+=`
        </div>
      </div>
    `,s.innerHTML=n}function c(){const s=document.getElementById("pending-returns-container");if(!s)return;const o=PMCStore.pendingReturns||[];if(o.length===0){s.innerHTML="";return}let n=`
      <div class="card" style="border: 2px solid var(--warning-color); background: rgba(253, 203, 110, 0.05); margin-top: var(--sp-4);">
        <h3 style="margin-bottom:var(--sp-3);display:flex;align-items:center;gap:8px;color:var(--warning-color);">
           Terdapat ${o.length} Antrean Verifikasi Retur dari Line
        </h3>
        <div style="background:rgba(245,158,11,0.08); border-radius:var(--radius-sm); padding:var(--sp-2) var(--sp-3); margin-bottom:var(--sp-3); font-size:var(--fs-xs); color:var(--text-secondary);">
           Klik "Terima" untuk menerima barang ke transit. Klik "Tolak" untuk mengembalikan ke line produksi.
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>Waktu</th>
              <th>Barcode</th>
              <th>Material</th>
              <th>Asal Line</th>
              <th>Kondisi</th>
              <th>Qty (Pcs)</th>
              <th>Tujuan Blok</th>
              <th style="width: 200px; text-align: center;">Aksi Verifikasi</th>
            </tr>
          </thead>
          <tbody>
    `;o.forEach(l=>{let a='<span style="color:var(--text-muted);">Otomatis</span>';if(l.targetBlockRowId){const h=PMCStore.transitInfoCache;if(h&&h.blocks)for(const p of h.blocks){const d=(p.rows||[]).find(x=>x.id===l.targetBlockRowId);if(d){const x=d.isFlexible?' <span style="color:#7c3aed;font-weight:700;">[SLOW]</span>':"";a=`${p.blockCode}.${d.rowNumber}${x}`;break}}}const r=l.condition==="sisa"?'<span class="badge badge-warning" style="font-size:10px;padding:2px 8px;">⚠️ SISA</span>':'<span class="badge badge-success" style="font-size:10px;padding:2px 8px;">✅ UTUH</span>',k=l.pcs?PMCStore.formatNumber(parseFloat(l.pcs)):"-";n+=`
        <tr>
          <td style="font-size:var(--fs-xs);">${l.date} ${l.time}</td>
          <td><strong style="font-family:monospace;">${l.barcode}</strong></td>
          <td>${l.material}</td>
          <td>Line ${l.line}</td>
          <td>${r}</td>
          <td style="font-weight:700;">${k}</td>
          <td>${a}</td>
          <td style="text-align: center; display: flex; gap: 8px; justify-content: center;">
            <button class="btn btn-primary btn-sm accept-btn" data-id="${l.id}" style="padding: 4px 8px; font-size: 0.8rem;">✅ Terima</button>
            <button class="btn btn-danger btn-sm reject-btn" data-id="${l.id}" style="padding: 4px 8px; font-size: 0.8rem;">❌ Tolak</button>
          </td>
        </tr>
      `}),n+=`
          </tbody>
        </table>
      </div>
    `,s.innerHTML=n,s.querySelectorAll(".accept-btn").forEach(l=>{l.addEventListener("click",async a=>{const r=a.target.getAttribute("data-id");if(confirm("Verifikasi terima stok retur ini ke Transit?")){const k=await PMCStore.verifyReturn(r,"accept");ToastComponent.show(k.message,k.success?"success":"danger"),T()}})}),s.querySelectorAll(".reject-btn").forEach(l=>{l.addEventListener("click",async a=>{const r=a.target.getAttribute("data-id");if(confirm("Tolak retur ini dan kembalikan stoknya ke Line?")){const k=await PMCStore.verifyReturn(r,"reject");ToastComponent.show(k.message,k.success?"success":"danger"),T()}})})}return{render:T}})();window.InboundTransitPage=lt;const dt=(()=>{let e=[],S=null,B="3P1",T="A";const P=[{id:"3P1",label:"Gudang Packing RNG (3P1)"},{id:"3F1",label:"Line Produksi RNG (3F1)"},{id:"3F2",label:"Produksi 3IN1 (3F2)"},{id:"3P2",label:"Gudang Packing 3IN1 (3P2)"}];function I(){if(window.location.hash!=="#/transit/outbound")return;ChartWrapper.destroyAll();const c=document.getElementById("page-content");c.innerHTML="";const s=document.createElement("div");s.className="page-enter";const o=document.createElement("div");o.className="page-header",o.innerHTML=`
      <div>
        <h2 class="page-title">Pengeluaran Area Transit (Outbound Multi-Tujuan)</h2>
        <p class="page-subtitle">Scan barcode muatan dari transit untuk dikeluarkan ke tujuan Produksi / Packing</p>
      </div>
    `,s.appendChild(o);const n=document.createElement("div");n.style.display="grid",n.style.gridTemplateColumns="320px 1fr",n.style.gap="var(--sp-6)",n.style.alignItems="start";const l=document.createElement("div");l.className="card";const a=document.createElement("h3");a.style.marginBottom="var(--sp-3)",a.style.display="flex",a.style.alignItems="center",a.style.gap="8px",a.innerHTML="<span>🔍</span> Scan Barcode Keluar",l.appendChild(a);const r=document.createElement("div");r.className="form-group",r.innerHTML='<label class="form-label">Tujuan Retur / Pengeluaran</label>';const k=document.createElement("select");k.className="form-input",k.style.marginBottom="var(--sp-3)",P.forEach(A=>{k.innerHTML+=`<option value="${A.id}" ${A.id===B?"selected":""}>${A.label}</option>`});const h=document.createElement("div");h.style.display=B==="3F1"?"block":"none",h.style.marginBottom="var(--sp-3)",h.className="form-group",h.innerHTML='<label class="form-label" style="color:var(--accent-color)">Pilih Mesin / Line</label>';const p=document.createElement("select");p.className="form-input",Array.from({length:25},(A,M)=>String.fromCharCode(65+M)).forEach(A=>{p.innerHTML+=`<option value="${A}" ${A===T?"selected":""}>${A}</option>`}),k.addEventListener("change",A=>{B=A.target.value,h.style.display=B==="3F1"?"block":"none"}),p.addEventListener("change",A=>{T=A.target.value}),r.appendChild(k),h.appendChild(p);const x=document.createElement("div");x.style.cssText="background:#000;border-radius:var(--radius-md);height:120px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;margin-bottom:var(--sp-4);",x.innerHTML=`
      <div style="width:80%;height:2px;background:rgba(255,50,50,0.8);box-shadow:0 0 10px red;position:absolute;top:50%;transform:translateY(-50%);animation:scanline 2s infinite alternate;"></div>
      <div style="color:rgba(255,255,255,0.3);font-size:2.5rem;">[|||]</div>
    `;const E=document.createElement("div");E.className="form-group";const b=document.createElement("label");b.className="form-label",b.textContent="No Barcode Transit (Scan)";const v=document.createElement("input");v.type="text",v.className="form-input",v.placeholder="Scan barcode disini...",v.autocomplete="off",v.style.flex="1";const m=CameraScanner.createScanButton(v),f=document.createElement("div");f.style.cssText="display:flex; gap:8px; align-items:stretch;",f.appendChild(v),f.appendChild(m);const i=document.createElement("label");i.className="form-label",i.style.marginTop="var(--sp-3)",i.textContent="Nama Material",S=document.createElement("input"),S.type="text",S.className="form-input",S.readOnly=!0,S.style.backgroundColor="var(--bg-secondary)";const t=document.createElement("label");t.className="form-label",t.style.marginTop="var(--sp-3)",t.style.color="var(--warning-color)",t.textContent="Diambil Dari Blok";const w=document.createElement("div");w.className="form-input",w.style.backgroundColor="rgba(253, 203, 110, 0.05)",w.style.border="1px dashed rgba(253, 203, 110, 0.4)",w.style.display="flex",w.style.alignItems="center",w.style.minHeight="50px",w.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan...</span>';const C=document.createElement("button");C.className="btn btn-primary",C.style.width="100%",C.style.marginTop="var(--sp-4)",C.textContent="Proses Pengeluaran",v.addEventListener("input",A=>{const M=A.target.value.trim();if(M.length>=5){const O=PMCStore.transitInventory.find(j=>j.barcode===M);O?(S.value=O.material,O.blockId&&O.rowId?w.innerHTML=`<span class="badge badge-warning" style="font-size:1.4rem; padding:var(--sp-2); font-weight:800; width:100%; text-align:center;">📍 B${O.blockId}.${O.rowId}</span>`:w.innerHTML='<span class="badge badge-secondary" style="font-size:1.1rem; padding:var(--sp-2); width:100%; text-align:center;">⚠️ Blok Tidak Diketahui</span>'):(S.value="",w.innerHTML='<span class="badge badge-danger">❌ Barcode tidak ada di Transit</span>')}else S.value="",w.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan...</span>'});const g=async()=>{const A=v.value.trim(),M=S.value.trim();if(A&&M){C.disabled=!0,C.textContent="Memproses...";const O=await PMCStore.requestTransitOutbound(A,B,B==="3F1"?T:null),j=new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit",second:"2-digit"});e.unshift({time:j,barcode:A,material:M,destination:B,success:O.success,message:O.message}),e.length>50&&e.pop(),O.success?ToastComponent.show(O.message,"success"):ToastComponent.show(O.message,"danger"),v.value="",S.value="",w.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan...</span>',v.focus(),C.disabled=!1,C.textContent="Proses Pengeluaran",y()}else ToastComponent.show("Scan barcode terlebih dahulu","warning")};v.addEventListener("keydown",A=>{A.key==="Enter"&&g()}),C.addEventListener("click",g),E.appendChild(r),E.appendChild(h),E.appendChild(x),E.appendChild(b),E.appendChild(f),E.appendChild(i),E.appendChild(S),E.appendChild(t),E.appendChild(w),E.appendChild(C),l.appendChild(E),n.appendChild(l);const L=document.createElement("div");L.className="card",L.style.minHeight="600px",L.style.display="flex",L.style.flexDirection="column",L.innerHTML='<h3 style="margin-bottom:var(--sp-3);padding-bottom:var(--sp-2);border-bottom:1px solid var(--border-color);">📜 Log Pengeluaran Transit</h3>';const H=document.createElement("div");H.id="scan-logs-container",H.style.flex="1",H.style.display="flex",H.style.flexDirection="column",H.style.gap="var(--sp-2)",H.style.overflowY="auto",L.appendChild(H),n.appendChild(L),s.appendChild(n),c.appendChild(s),y(),setTimeout(()=>{v&&v.focus()},100),TopbarComponent.render("/transit/outbound")}function y(){const c=document.getElementById("scan-logs-container");if(c){if(e.length===0){c.innerHTML='<div style="text-align:center;color:var(--text-muted);padding:var(--sp-4);font-size:var(--fs-sm);">Belum ada aktivitas scan keluar pada sesi ini.</div>';return}c.innerHTML=e.map(s=>`
      <div style="background:var(--bg-secondary);padding:var(--sp-2) var(--sp-3);border-left:4px solid ${s.success?"var(--primary-color)":"var(--danger-color)"};border-radius:var(--radius-sm);display:flex;flex-direction:column;gap:4px;">
        <div style="display:flex;justify-content:space-between;font-size:var(--fs-xs);color:var(--text-muted);">
          <span>⏱ ${s.time}</span>
          <span style="font-weight:600;color:${s.success?"var(--primary-color)":"var(--danger-color)"}">${s.success?"✅ TERKIRIM":"❌ GAGAL"}</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
            <div style="font-weight:600;font-size:var(--fs-sm);">${s.barcode} <span style="font-weight:normal;color:var(--text-secondary)">— ${s.material}</span></div>
            <span class="badge badge-accent" style="font-size:0.6rem">Ke: ${s.destination}</span>
        </div>
        <div style="font-size:var(--fs-xs);color:var(--success-color);">${s.message}</div>
      </div>
    `).join("")}}return{render:I}})();window.TransitOutboundPage=dt;const ct=(()=>{let e="",S="",B="",T="",P="",I="",y=new Set;function c(){var f;if(window.location.hash!=="#/transit/stock-on-hand")return;ChartWrapper.destroyAll();const s=document.getElementById("page-content");let o=document.getElementById("stock-on-hand-page");const n=!o;n&&(o=document.createElement("div"),o.id="stock-on-hand-page",o.className="page-content",s.replaceChildren(o));const l=Array.isArray(PMCStore.transitInventory)?PMCStore.transitInventory:[],a=PMCStore.getBlockLayout(),r={},k={};l.forEach(i=>{const t=i.material||i.materialName;if(!t)return;r[t]=(r[t]||0)+(i.palletsAvailable||0);const w=PMCStore.getPalletQty(t)||1,C=i.pcs!==void 0&&i.pcs!==null&&parseFloat(i.pcs)>0?parseFloat(i.pcs):(i.palletsAvailable||0)*w;k[t]=(k[t]||0)+C});const h=r,p=Object.keys(h).length;let d=0;for(const i in h)d+=h[i];const x=l.map(i=>{let t="-";const w=a.find(C=>C.id===i.blockId||i.rowId&&C.rows.some(g=>g.id===i.rowId));if(w){const C=w.rows.find(g=>g.id===i.rowId);C&&(t=`${w.blockCode!==void 0?w.blockCode:w.id}.${C.rowNumber!==void 0?C.rowNumber:C.id}`)}return{...i,_blockText:t}}),E=x.filter(i=>{const t=(i.barcode||"").toLowerCase(),w=(i.mid||"").toLowerCase(),C=i.material||"",g=i.supplier||"";return t.includes(e.toLowerCase())&&w.includes(S.toLowerCase())&&(B===""||C===B)&&(T===""||g===T)&&(P===""||i._blockText===P)&&(I===""||i.dateInTransit===I)});if(n){TopbarComponent.render("/transit/stock-on-hand");const i=document.createElement("div");i.className="page-header",i.innerHTML=`
        <div>
          <h2 class="page-title">Stock On Hand (Area Transit)</h2>
          <p class="page-subtitle">Pantau & kelola stok material yang tersedia di area transit secara FIFO.</p>
        </div>
        <button id="btn-delete-all-transit" class="btn btn-danger" style="gap:6px;">
          <span></span> Hapus Semua Stok Transit
        </button>
      `,o.appendChild(i);const t=document.createElement("div");t.className="dashboard-grid",t.id="transit-stats-row",o.appendChild(t);const w=document.createElement("div");w.className="section",w.id="transit-summary-section",w.style.marginTop="var(--sp-6)",o.appendChild(w);const C=document.createElement("div");C.className="section",C.id="transit-table-section",C.style.marginTop="var(--sp-6)",o.appendChild(C)}const b=document.getElementById("transit-stats-row");b&&b.replaceChildren(StatCardComponent.create({label:"Total Batch Aktif",value:l.length,icon:"🏷️",color:"rgba(108,92,231,0.12)",noAnim:!n}),StatCardComponent.create({label:"Material Tersedia",value:p,icon:"📦",color:"rgba(0,184,148,0.12)",noAnim:!n}),StatCardComponent.create({label:"Total Pallet (Transit)",value:d,icon:"📋",color:"rgba(253,203,110,0.12)",noAnim:!n}));const v=document.getElementById("transit-summary-section");v&&(p===0?v.innerHTML="":v.innerHTML=`
          <h3 style="margin-bottom:var(--sp-4); color:var(--text-primary); font-size:var(--fs-md); display:flex; align-items:center; gap:8px;">
            <span style="font-size:1.2rem;"></span> Summary per Material
          </h3>
          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(200px, 1fr)); gap:var(--sp-4);">
            ${Object.keys(h).sort().map(i=>{const t=h[i],w=k[i]||0,C=PMCStore.getMaterialUOM(i);return`
                <div style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:var(--sp-4); box-shadow:0 4px 6px rgba(0,0,0,0.05);">
                  <div style="font-weight:700; color:var(--primary-color); font-size:var(--fs-base); margin-bottom:8px;">${i}</div>
                  <div style="display:flex; justify-content:space-between; font-size:var(--fs-sm); margin-bottom:4px;">
                    <span style="color:var(--text-secondary);">Total Stok:</span>
                    <span style="font-weight:700; color:var(--text-primary);">${PMCStore.formatNumber(w)} <span style="color:var(--text-muted); font-weight:400; font-size:10px;">${C}</span></span>
                  </div>
                  <div style="display:flex; justify-content:space-between; font-size:var(--fs-sm);">
                    <span style="color:var(--text-secondary);">Jumlah Pallet:</span>
                    <span style="font-weight:700; color:var(--text-primary);">${t} <span style="color:var(--text-muted); font-weight:400; font-size:10px;">plt</span></span>
                  </div>
                </div>`}).join("")}
          </div>
        `);const m=document.getElementById("transit-table-section");if(m)if(l.length===0)m.innerHTML='<div class="empty-state"><div class="empty-state-icon">📭</div><div class="empty-state-text">Area transit saat ini kosong. Belum ada stok material yang tersedia.</div></div>';else{const i=[...new Set(x.map(A=>A.material).filter(Boolean))].sort(),t=[...new Set(x.map(A=>A.supplier).filter(Boolean).filter(A=>A!=="-"))].sort(),w=[...new Set(x.map(A=>A._blockText).filter(Boolean).filter(A=>A!=="-"))].sort((A,M)=>A.localeCompare(M,void 0,{numeric:!0})),C=[...new Set(x.map(A=>A.dateInTransit).filter(Boolean))].sort((A,M)=>M.localeCompare(A)),g=i.map(A=>`<option value="${A}" ${B===A?"selected":""}>${A}</option>`).join(""),L=t.map(A=>`<option value="${A}" ${T===A?"selected":""}>${A}</option>`).join(""),H=w.map(A=>`<option value="${A}" ${P===A?"selected":""}>${A}</option>`).join("");m.innerHTML=`
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--sp-4);">
            <h3 style="margin:0; font-size:var(--fs-md); color:var(--text-primary);">Detail Inventori Transit (FIFO)</h3>
            <div>
              <button id="btn-delete-selected-transit" class="btn btn-danger btn-sm" style="display:${y.size>0?"inline-block":"none"}; transition:all 0.2s;">
                <span style="margin-right:4px;"></span> Hapus Terpilih (<span id="transit-delete-count">${y.size}</span>)
              </button>
            </div>
          </div>
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:40px; text-align:center;"><input type="checkbox" id="chk-transit-all" ${E.length>0&&E.every(A=>y.has(A.id))?"checked":""} style="cursor:pointer; accent-color:var(--primary-color);" /></th>
                <th>No Barcode</th>
                <th>No MID</th>
                <th>Tgl FIFO (Gudang)</th>
                <th>Tgl Masuk Transit</th>
                <th>Blok</th>
                <th>Material</th>
                <th>Supplier</th>
                <th style="text-align:right">Sisa Qty</th>
                <th style="text-align:center">Aksi</th>
              </tr>
              <tr style="background:rgba(108,92,231,0.05);">
                <th></th>
                <th><input type="text" id="flt-tr-barcode" value="${e}" placeholder="Cari barcode..." class="form-control" style="padding:4px;font-size:11px;height:24px;width:100%;"></th>
                <th><input type="text" id="flt-tr-mid" value="${S}" placeholder="Cari MID..." class="form-control" style="padding:4px;font-size:11px;height:24px;width:100%;"></th>
                <th></th>
                <th>
                  <select id="flt-tr-date" class="form-control" style="padding:4px;font-size:11px;height:28px;width:100%;cursor:pointer;">
                    <option value="">Semua Tgl</option>
                    ${C.map(A=>`<option value="${A}" ${I===A?"selected":""}>${PMCStore.formatDate(A)}</option>`).join("")}
                  </select>
                </th>
                <th>
                  <select id="flt-tr-blok" class="form-control" style="padding:4px;font-size:11px;height:28px;width:100%;cursor:pointer;">
                    <option value="">Semua Blok</option>
                    ${H}
                  </select>
                </th>
                <th>
                  <select id="flt-tr-mat" class="form-control" style="padding:4px;font-size:11px;height:28px;width:100%;cursor:pointer;">
                    <option value="">Semua Material</option>
                    ${g}
                  </select>
                </th>
                <th>
                  <select id="flt-tr-sup" class="form-control" style="padding:4px;font-size:11px;height:28px;width:100%;cursor:pointer;">
                    <option value="">Semua Supplier</option>
                    ${L}
                  </select>
                </th>
                <th></th>
                <th></th>
              </tr>
            </thead>
            <tbody id="transit-table-body">
              ${E.length===0?'<tr><td colspan="9" style="text-align:center;padding:var(--sp-4);color:var(--text-secondary);">Data tidak ditemukan dengan filter yang dipilih.</td></tr>':""}
              ${E.map(A=>{const M=y.has(A.id),O=A.dateInGudang&&A.dateInGudang!=="-"?PMCStore.formatDate(A.dateInGudang):"-",j=A.dateInTransit?`${PMCStore.formatDate(A.dateInTransit)} <span style="font-size:var(--fs-xs);color:var(--text-muted);">${PMCStore.formatTime(A.timeInTransit)}</span>`:"-",R=PMCStore.getPalletQty(A.material)||1,J=A.pcs!==void 0&&A.pcs!==null&&parseFloat(A.pcs)>0?parseFloat(A.pcs):(A.palletsAvailable||0)*R,W=PMCStore.getMaterialUOM(A.material);return`
                  <tr>
                    <td style="text-align:center;"><input type="checkbox" class="chk-transit-row" data-id="${A.id}" ${M?"checked":""} style="cursor:pointer;accent-color:var(--primary-color);" /></td>
                    <td><span style="font-family:monospace;font-size:var(--fs-base);font-weight:700;background:rgba(108,92,231,0.10);padding:2px 8px;border-radius:4px;color:var(--primary-color);">${A.barcode||"-"}</span></td>
                    <td><span style="font-family:monospace;font-size:var(--fs-sm)">${A.mid||"-"}</span></td>
                    <td>${O}</td>
                    <td>${j}</td>
                    <td><span class="badge badge-primary" style="font-size:11px;"> ${A._blockText}</span></td>
                    <td><strong style="font-size:var(--fs-base);">${A.material}</strong></td>
                    <td><span style="font-size:var(--fs-sm);">${A.supplier||"-"}</span></td>
                    <td style="text-align:right">
                      <span class="badge ${J>0?"badge-primary":"badge-danger"}">${PMCStore.formatNumber(J)} ${W}</span>
                      <div style="font-size:10px;color:var(--text-muted);margin-top:2px;">${A.palletsAvailable||0} Plt</div>
                    </td>
                    <td style="text-align:center">
                      <button class="btn btn-secondary btn-sm" data-bc="${A.barcode||""}" data-mid="${A.mid||""}" data-qty="${J||""}" data-mat="${A.material||""}" data-date="${A.dateInGudang||A.dateInTransit||""}" onclick="if(window.BarcodePrinter) { window.BarcodePrinter.showModal({barcode: this.dataset.bc, mid: this.dataset.mid, qty: this.dataset.qty, materialName: this.dataset.mat, dateIn: this.dataset.date}); } else { alert('BarcodePrinter not loaded'); }">Print</button>
                    </td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        `}(f=document.getElementById("btn-delete-all-transit"))==null||f.addEventListener("click",()=>{const i=(PMCStore.transitInventory||[]).length;if(i===0){ToastComponent.show("Tidak ada stok di Transit untuk dihapus","info");return}if(confirm(`Yakin ingin menghapus SEMUA ${i} batch stok di Area Transit? Tindakan ini tidak bisa dibatalkan!`)){const t=PMCStore.deleteAllTransitInventory();ToastComponent.show(t.message,t.success?"success":"error")}}),l.length>0&&setTimeout(()=>{document.querySelectorAll(".action-print-btn").forEach(A=>{A.addEventListener("click",M=>{window.BarcodePrinter&&window.BarcodePrinter.showModal({barcode:M.target.dataset.bc,mid:M.target.dataset.mid,qty:M.target.dataset.qty,materialName:M.target.dataset.mat,dateIn:M.target.dataset.date})})});const i=(A,M)=>{const O=document.getElementById(A);O&&(O.addEventListener("input",j=>{const R=j.target.selectionStart,J=j.target.selectionEnd;M(j.target.value),c(),setTimeout(()=>{const W=document.getElementById(A);W&&(W.focus(),W.setSelectionRange(R,J))},10)}),O.addEventListener("keydown",j=>{j.key==="Enter"&&(j.preventDefault(),c())}))},t=(A,M)=>{const O=document.getElementById(A);O&&O.addEventListener("change",j=>{M(j.target.value),c()})};i("flt-tr-barcode",A=>e=A),i("flt-tr-mid",A=>S=A),t("flt-tr-blok",A=>P=A),t("flt-tr-mat",A=>B=A),t("flt-tr-sup",A=>T=A),t("flt-tr-date",A=>I=A);const w=document.getElementById("chk-transit-all"),C=document.querySelectorAll(".chk-transit-row"),g=document.getElementById("btn-delete-selected-transit"),L=document.getElementById("transit-delete-count"),H=()=>{g&&L&&(g.style.display=y.size>0?"inline-block":"none",L.textContent=y.size)};w&&w.addEventListener("change",A=>{C.forEach(M=>{M.checked=A.target.checked,A.target.checked?y.add(M.getAttribute("data-id")):y.delete(M.getAttribute("data-id"))}),H()}),C.forEach(A=>{A.addEventListener("change",M=>{const O=M.target.getAttribute("data-id");if(M.target.checked?y.add(O):y.delete(O),w){let j=0;C.forEach(R=>{R.checked&&j++}),w.checked=j===C.length&&C.length>0}H()})}),H(),g&&g.addEventListener("click",()=>{confirm(`Yakin ingin menghapus ${y.size} batch stok yang dipilih dari Transit?`)&&(Array.from(y).forEach(A=>PMCStore.deleteTransitInventoryItem(A)),y.clear(),ToastComponent.show("Batch terpilih berhasil dihapus dari Transit","success"))})},50)}return PMCStore.on("transitChanged",()=>{window.location.hash==="#/transit/stock-on-hand"&&c()}),{render:c}})();window.StockOnHandTransitPage=ct;const pt=(()=>{let e=!1;async function S(){if(!window.location.hash.startsWith("#/transit/info")||e)return;e=!0,ChartWrapper.destroyAll();const B=document.getElementById("page-content");B.innerHTML=`
      <div style="display:flex; align-items:center; justify-content:center; height:400px; color:var(--text-muted); flex-direction:column; gap:var(--sp-4);">
        <div class="spinner"></div>
        <p style="font-size:1.1rem; font-weight:500; letter-spacing:1px;">Menginisialisasi Sensor Grid Transit...</p>
      </div>
    `;let T=PMCStore.getLogicalDateStr();try{if(await Promise.all([PMCStore.loadTransitInfoFromAPI(),PMCStore.loadActiveDeliveriesFromAPI(),(async()=>{(!PMCStore.schedules||PMCStore.schedules.length===0)&&await PMCStore.loadSchedulesFromAPI()})(),(async()=>{(!PMCStore.bomData||PMCStore.bomData.length===0)&&await PMCStore.loadMasterDataFromAPI()})()]),PMCStore.schedules&&PMCStore.schedules.length>0){const k=[...new Set(PMCStore.schedules.map(h=>h.date))].sort();k.length>0&&!k.includes(T)&&(T=k[0])}const[P,I,y]=await Promise.all([PMCStore.getLineMaterialRequirements(T),PMCStore.getTransitInfo(),PMCStore.getPriorityAlerts(T)]),c=PMCStore.getTransitStockPerLine();B.innerHTML="";const s=document.createElement("div");s.className="page-enter";const o=document.createElement("div");o.className="page-header",o.style.marginBottom="2rem",o.style.paddingBottom="1.5rem",o.style.borderBottom="1px solid rgba(255,255,255,0.05)",o.innerHTML=`
        <div style="display:flex; flex-direction:column; gap:0.5rem;">
          <h2 class="page-title" style="font-size: 2rem; background: linear-gradient(90deg, #564c4c, #a5b4fc); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-weight: 800; letter-spacing: -0.5px;">
            <span style="-webkit-text-fill-color: initial;"></span> MONITOR DISTRIBUSI TRANSIT
          </h2>
          <p class="page-subtitle" style="font-size:1.05rem; color:var(--text-muted);">
            Ketersediaan Stok Aktual VS Buffer Pengiriman (Level Jam)
          </p>
        </div>
      `,s.appendChild(o);const n=document.createElement("div");if(n.className="section",n.style.marginBottom="3rem",n.innerHTML=`
        <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:1.5rem;">
          <div style="width:4px; height:24px; background:var(--danger-color); border-radius:4px; box-shadow:0 0 10px var(--danger-color);"></div>
          <h3 class="section-title" style="margin:0; font-size:1.3rem;">Status Prioritas Panggil (Request)</h3>
        </div>
      `,y.length>0){const k=document.createElement("div");k.className="priority-grid",y.forEach(h=>{const p=h.status==="KRITIS",d=document.createElement("div");d.className=`priority-card ${p?"priority-card--kritis":"priority-card--warning"}`,d.innerHTML=`
            <div class="priority-status ${p?"priority-status--kritis":"priority-status--warning"}">
              ${p?"🔴":"🟡"} STATUS: ${h.status}
            </div>
            <div class="priority-material">
              ${h.material}
              <span class="priority-block-badge">📍 ${h.blockLabel}</span>
            </div>
            <div class="priority-details">
              <div>Stok: <strong>${PMCStore.formatNumber(h.actual)} Pcs</strong></div>
              ${h.incoming>0?`<div style="color:#00d2ff">OTW: <strong>${PMCStore.formatNumber(h.incoming)}</strong></div>`:""}
            </div>
            <div class="priority-footer">
              Kirim: <strong>${h.bufferPallets} Palet</strong> (@ ${PMCStore.formatNumber(h.palletQty)} pcs)
            </div>
          `,k.appendChild(d)}),n.appendChild(k)}else{const k=document.createElement("div");k.className="priority-grid",k.innerHTML=`
          <div class="priority-card priority-card--safe">
            <div style="font-size:1.8rem; margin-bottom:var(--sp-2);"></div>
            <div style="font-weight:700; font-size:var(--fs-base); color:#00e0a3;">Stok Buffer Terkendali</div>
            <div style="font-size:var(--fs-xs); color:var(--text-secondary); margin-top:4px;">Tidak ada request prioritas yang memerlukan pengiriman segera saat ini.</div>
          </div>
        `,n.appendChild(k)}s.appendChild(n);const l=document.createElement("div");l.className="section",l.innerHTML=`
        <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:1.5rem;">
          <div style="width:4px; height:24px; background:var(--primary-color); border-radius:4px; box-shadow:0 0 10px rgba(99, 102, 241, 0.5);"></div>
          <h3 class="section-title" style="margin:0; font-size:1.3rem;">Pemetaan Stok Aktual per Blok</h3>
        </div>
      `;const a=document.createElement("div");a.style.display="grid",a.style.gridTemplateColumns="repeat(auto-fill, minmax(340px, 1fr))",a.style.gap="2rem",I.blocks.forEach(k=>{if(!k.rows.some(E=>E.material&&E.material.trim()!==""))return;const p=document.createElement("div");p.style.background="rgba(20, 25, 35, 0.4)",p.style.border="1px solid rgba(255, 255, 255, 0.05)",p.style.borderRadius="16px",p.style.padding="1.5rem",p.style.boxShadow="0 10px 30px rgba(0,0,0,0.2)",p.style.backdropFilter="blur(10px)",p.style.position="relative";const d=document.createElement("div");d.style.position="absolute",d.style.top="-2px",d.style.right="1.5rem",d.style.width="30px",d.style.height="4px",d.style.background="rgba(99, 102, 241, 0.6)",d.style.borderRadius="4px",d.style.boxShadow="0 2px 10px rgba(99, 102, 241, 0.5)",p.appendChild(d);let x=`
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:12px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="display:inline-flex; width:24px; height:24px; background:var(--primary-color); color:white; align-items:center; justify-content:center; border-radius:6px; font-weight:800; font-size:0.9rem;  box-shadow:0 2px 8px rgba(99, 102, 241, 0.4);">B</span>
              <h4 style="margin:0; font-size:1.2rem; font-weight:700; color:var(--text-main); letter-spacing:0.5px;">Blok ${k.blockCode||k.id}</h4>
            </div>
            <span style="font-size:0.8rem; color:var(--text-muted); background:rgba(255,255,255,0.05); padding:4px 10px; border-radius:100px; font-weight:600;">Area Aktif</span>
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
        `;k.rows.forEach(E=>{if(!E.material||E.material.trim()==="")return;const b=E.maxPallets>0?E.qty/E.maxPallets*100:0,v=`${k.blockCode||k.id}.${E.rowNumber||E.id}`;if(E.qty===0){const m=E.isFlexible?"rgba(124, 58, 237, 0.4)":"var(--text-muted)",f=E.isFlexible?"📦 Slow Moving":`${E.material} (Kosong)`;x+=`
              <div style="display:flex; align-items:center; gap:12px; padding:6px 0; border-bottom:1px solid rgba(255,255,255,0.02); opacity:0.6;">
                <span style="width:40px; font-size:0.75rem; color:${m}; font-weight:600;">${v}</span>
                <span style="flex:1; font-size:0.85rem; color:${m}; font-style:italic;">${f}</span>
                <span style="font-size:0.75rem; color:var(--text-muted); font-variant-numeric:tabular-nums;">0 / ${E.maxPallets}</span>
              </div>
            `}else{let m=b>80?"16, 185, 129":b>40?"245, 158, 11":"99, 102, 241",f=b>80?"var(--success-color)":b>40?"var(--warning-color)":"var(--primary-color)";E.isFlexible&&(m="124, 58, 237",f="#7c3aed");const i=E.material==="MIXED STOCK"?"📦 MIXED STOCK":E.material;x+=`
              <div style="position:relative; display:flex; align-items:center; gap:12px; padding:8px 12px; border-radius:6px; background:rgba(255,255,255,0.02); overflow:hidden; border:1px solid rgba(${m}, 0.1);">
                <!-- Ambient Ambient Fill (sebagai pengganti bar kaku) -->
                <div style="position:absolute; top:0; left:0; height:100%; width:${b}%; background:linear-gradient(90deg, rgba(${m},0.15) 0%, rgba(${m},0) 100%); z-index:0; border-left:3px solid ${f};"></div>
                
                <!-- Konten Teks Rak -->
                <div style="position:relative; z-index:1; width:40px; font-size:0.8rem; color:${f}; font-weight:800; text-shadow:0 0 10px rgba(${m}, 0.5);">${v}</div>
                <div style="position:relative; z-index:1; flex:1; font-size:0.95rem; font-weight:600; color:#e0e7ff; letter-spacing:0.5px; text-shadow:0 0 5px rgba(224, 231, 255, 0.3); opacity:0.9;">${i}</div>
                <div style="position:relative; z-index:1; display:flex; align-items:baseline; gap:4px;">
                  <span style="font-size:1.15rem; font-weight:800; color:${f}; text-shadow:0 0 8px rgba(${m}, 0.6); font-variant-numeric: tabular-nums;">${E.qty}</span>
                  <span style="font-size:0.75rem; color:rgba(255,255,255,0.4);">/ ${E.maxPallets}</span>
                </div>
              </div>
            `}}),p.innerHTML=x+"</div>",a.appendChild(p)}),l.appendChild(a),window.self!==window.top||s.appendChild(l),B.appendChild(s),TopbarComponent.render("/transit/info")}catch(P){console.error("Live distribution render error:",P),B.innerHTML=`
        <div style="background:rgba(239, 68, 68, 0.1); border:1px solid rgba(239, 68, 68, 0.3); border-radius:12px; padding:2rem; text-align:center; color:white; max-width:600px; margin:40px auto;">
          <div style="font-size:3rem; margin-bottom:1rem;"></div>
          <h3 style="font-size:1.5rem; color:var(--danger-color); margin-bottom:1rem;">Gagal Memuat Navigasi Transit</h3>
          <p style="color:var(--text-muted); font-size:1rem; margin-bottom:2rem;">Koneksi sensor terputus. Silakan hubungi tim Admin atau coba refresh modul ini.</p>
          <div style="font-family:monospace; background:rgba(0,0,0,0.3); padding:1rem; border-radius:8px; color:rgba(255,255,255,0.5); font-size:0.85rem; text-align:left;">
            [Log] ${P.message}
          </div>
        </div>
      `}finally{e=!1}}return PMCStore.on("transitChanged",S),PMCStore.on("stockChanged",S),PMCStore.on("deliveryChanged",S),{render:S}})();window.LiveDistributionPage=pt;const ut=(()=>{let e={startDate:"",endDate:"",material:"ALL",line:"ALL",sku:"ALL",block:"ALL",row:"ALL"};const S=new Set;async function B(){if(window.location.hash!=="#/transit/mutation")return;ChartWrapper.destroyAll();const T=document.getElementById("page-content");T.innerHTML="";const P=document.createElement("div");P.className="page-enter";try{let w=function(){var M;if(typeof XLSX>"u"){ToastComponent.show("Library Excel belum dimuat!","error");return}const g=e.startDate||e.endDate?`${e.startDate||"Awal"} s/d ${e.endDate||"Akhir"}`:"Semua Waktu",L=[["Laporan Mutasi Stok Area Transit"],["Filter Tanggal:",g],["Filter Material:",e.material],["Filter Line:",e.line],["Filter SKU:",e.sku],["Filter Blok:",e.block!=="ALL"?`Blok ${((M=(PMCStore.transitInfoCache.blocks||[]).find(O=>O.id===e.block))==null?void 0:M.blockCode)||""}`:"Semua Blok"],[],["Material / Produk","UOM","Saldo Awal","Masuk (Gudang)","Retur (Line)","Pengeluaran (OUT)","Penyesuaian (ADJ)","Saldo Akhir","Stok Aktual","Selisih"]];i.forEach(O=>{L.push([O.material,O.uom,O.initial,O.inboundWarehouse,O.inboundReturn,O.outbound,O.adjust,O.final,O.actualStock!==null?O.actualStock:"-",O.selisih!==null?O.selisih:0])});const H=XLSX.utils.aoa_to_sheet(L),A=XLSX.utils.book_new();XLSX.utils.book_append_sheet(A,H,"Mutasi Stok"),XLSX.writeFile(A,"Laporan_Mutasi_Stok.xlsx"),ToastComponent.show("Berhasil diekspor ke Excel","success")},C=function(){var j;if(!window.jspdf||!window.jspdf.jsPDF){ToastComponent.show("Library PDF belum dimuat. Mengunduh...","warning");return}const{jsPDF:g}=window.jspdf,L=new g("l","mm","a4");L.setFontSize(16),L.text("Laporan Mutasi Stok Area Transit",14,20);const H=e.startDate||e.endDate?`${e.startDate||"Awal"} s/d ${e.endDate||"Akhir"}`:"Semua Waktu";L.setFontSize(10),L.text(`Filter Tanggal: ${H}`,14,30),L.text(`Filter Material: ${e.material}`,14,36),L.text(`Filter Line: ${e.line} | Filter SKU: ${e.sku}`,14,42);const A=e.block!=="ALL"?`Blok ${((j=(PMCStore.transitInfoCache.blocks||[]).find(R=>R.id===e.block))==null?void 0:j.blockCode)||""}`:"Semua Blok";L.text(`Filter Blok: ${A}`,14,48);const M=["Material / Produk","UOM","Awal","Msk Gdg","Retur","Out","ADJ","Book","Act","Sel"],O=[];i.forEach(R=>{O.push([R.material,R.uom,R.initial.toString(),R.inboundWarehouse.toString(),R.inboundReturn.toString(),R.outbound.toString(),R.adjust.toString(),R.final.toString(),R.actualStock!==null?R.actualStock.toString():"-",R.selisih!==null?R.selisih.toString():"0"])}),L.autoTable({head:[M],body:O,startY:55,theme:"grid",headStyles:{fillColor:[108,92,231]},styles:{fontSize:7},columnStyles:{0:{cellWidth:40},9:{fontStyle:"bold"}},didParseCell:function(R){R.column.index===9&&R.cell.text[0]!=="0"&&(R.cell.styles.textColor=[231,76,60])}}),L.save("Laporan_Mutasi_Stok.pdf"),ToastComponent.show("Berhasil diekspor ke PDF","success")};const I=document.createElement("div");I.className="page-header",I.innerHTML=`
        <div>
          <h2 class="page-title">Mutasi Stok Area Transit</h2>
          <p class="page-subtitle">Laporan riwayat pergerakan stok beserta Saldo Awal, Inbound, Outbound, dan Saldo Akhir.</p>
        </div>
        <div style="display:flex; gap: 8px;">
          <button id="btn-export-excel" class="btn btn-success">Export Excel</button>
          <button id="btn-export-pdf" class="btn btn-danger">Export PDF</button>
        </div>
      `,P.appendChild(I);const y=document.createElement("div");y.className="section",y.style.display="flex",y.style.gap="var(--sp-4)",y.style.flexWrap="wrap",y.style.alignItems="end",P.appendChild(y);const c=document.createElement("div");c.className="section",c.innerHTML='<div class="loading-spinner">Memuat data mutasi...</div>',P.appendChild(c),await PMCStore.loadTransitInfoFromAPI(),await PMCStore.loadStockMutationsFromAPI(e);const s=new Map;PMCStore.bomData&&PMCStore.bomData.forEach(g=>{if(g.skuId){const L=PMCStore.getSKU(g.skuId);s.set(g.skuId,L?L.name:g.skuId)}}),PMCStore.lineStock&&Object.keys(PMCStore.lineStock).forEach(g=>S.add(g)),PMCStore.linePerSku&&PMCStore.linePerSku.forEach(g=>{g.line&&S.add(g.line)}),["A","B","C","D","E","Produksi"].forEach(g=>S.add(g));const o=["ALL","Gudang -> Transit","Transit -> Gudang",...Array.from(S).sort(),"Koreksi Saldo Awal","Stock Check Adjustment","BPP Adjustment"],n=Array.from(s.entries()).sort((g,L)=>g[1].localeCompare(L[1])).map(([g,L])=>({id:g,name:L}));T.appendChild(P),await PMCStore.loadTransitInfoFromAPI(),await PMCStore.loadStockMutationsFromAPI(e),c.innerHTML="";const l=document.createElement("div");l.className="form-group",l.style.flex="1",l.style.minWidth="150px",l.innerHTML=`<label class="form-label">Dari Tanggal</label><input type="date" id="filter-date-start" class="form-control" value="${e.startDate}">`;const a=document.createElement("div");a.className="form-group",a.style.flex="1",a.style.minWidth="150px",a.innerHTML=`<label class="form-label">Sampai Tanggal</label><input type="date" id="filter-date-end" class="form-control" value="${e.endDate}">`;const r=document.createElement("div");r.className="form-group",r.style.flex="1",r.style.minWidth="180px";let k='<option value="ALL">Semua Material</option>';const h=new Set;PMCStore.bomData.forEach(g=>g.components.forEach(L=>h.add(L.name))),Array.from(h).sort().forEach(g=>{k+=`<option value="${g}" ${e.material===g?"selected":""}>${g}</option>`}),r.innerHTML=`<label class="form-label">Material</label><select id="filter-mat" class="form-control">${k}</select>`;const p=document.createElement("div");p.className="form-group",p.style.flex="1",p.style.minWidth="150px";let d="";o.forEach(g=>{d+=`<option value="${g}" ${e.line===g?"selected":""}>${g==="ALL"?"Semua Line/Sumber":g}</option>`}),p.innerHTML=`<label class="form-label">Line / Sumber</label><select id="filter-line" class="form-control">${d}</select>`;const x=document.createElement("div");x.className="form-group",x.style.flex="1",x.style.minWidth="150px";let E=`<option value="ALL" ${e.sku==="ALL"?"selected":""}>Semua SKU</option>`;n.forEach(g=>{E+=`<option value="${g.id}" ${e.sku===g.id?"selected":""}>${g.name}</option>`}),x.innerHTML=`<label class="form-label">SKU</label><select id="filter-sku" class="form-control">${E}</select>`;const b=document.createElement("div");b.className="form-group",b.style.flex="1",b.style.minWidth="150px";let v='<option value="ALL">Semua Blok</option>';(!PMCStore.transitInfoCache.blocks||PMCStore.transitInfoCache.blocks.length===0)&&await PMCStore.loadTransitInfoFromAPI(),(PMCStore.transitInfoCache.blocks||[]).forEach(g=>{v+=`<option value="${g.id}" ${e.block===g.id?"selected":""}>Blok ${g.blockCode}</option>`}),b.innerHTML=`<label class="form-label">Blok</label><select id="filter-block" class="form-control">${v}</select>`;const m=document.createElement("div");m.className="form-group",m.style.flex="1",m.style.minWidth="150px";let f='<option value="ALL">Semua Baris</option>';if(e.block!=="ALL"){const g=(PMCStore.transitInfoCache.blocks||[]).find(L=>L.id===e.block);g&&g.rows&&g.rows.forEach(L=>{const H=`${g.blockCode}.${L.rowNumber}`;f+=`<option value="${L.id}" ${e.row===L.id?"selected":""}>${H}</option>`})}m.innerHTML=`<label class="form-label">Baris</label><select id="filter-row" class="form-control" ${e.block==="ALL"?"disabled":""}>${f}</select>`,y.appendChild(l),y.appendChild(a),y.appendChild(r),y.appendChild(p),y.appendChild(x),y.appendChild(b),y.appendChild(m),P.appendChild(y),setTimeout(()=>{["date-start","date-end","mat","line","sku","block","row"].forEach(H=>{const A=document.getElementById(`filter-${H}`);A&&A.addEventListener("change",M=>{H==="date-start"?e.startDate=M.target.value:H==="date-end"?e.endDate=M.target.value:H==="block"?(e.block=M.target.value,e.row="ALL"):e[H==="mat"?"material":H]=M.target.value,B()})});const g=document.getElementById("btn-export-excel");g&&g.addEventListener("click",w);const L=document.getElementById("btn-export-pdf");L&&L.addEventListener("click",C)},0);const{reportList:i,summary:t}=PMCStore.getMutationReport(e);if(c.className="section",c.style.overflowX="auto",i.length===0)c.innerHTML='<div class="empty-state">Belum ada data mutasi yang sesuai dengan filter.</div>';else{const g=j=>typeof j=="number"?j.toLocaleString("id-ID"):j,L=i.filter(j=>j.selisih!==null&&Math.abs(j.selisih)>1e-4).length;if(L>0){const j=document.createElement("div");j.className="alert alert-warning",j.style.marginBottom="var(--sp-4)",j.innerHTML=`⚠️ Terdeteksi <strong>${L} item</strong> dengan selisih antara Saldo Akhir dan Stok Aktual.`,c.appendChild(j)}const H=`
        <style>
          .table-premium {
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
            background: rgba(16, 25, 45, 0.4);
            backdrop-filter: blur(12px);
            border-radius: 12px;
            overflow: hidden;
            border: 1px solid rgba(0, 195, 255, 0.15);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            margin-top: 10px;
          }
          .table-premium thead th {
            background: rgba(0, 195, 255, 0.08);
            color: #00c3ff;
            font-weight: 600;
            letter-spacing: 0.8px;
            text-transform: uppercase;
            font-size: 0.7rem;
            padding: 12px 14px;
            border-bottom: 2px solid rgba(0, 195, 255, 0.2);
            white-space: nowrap;
          }
          .table-premium tbody td {
            padding: 10px 14px;
            font-size: 0.85rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.03);
            vertical-align: middle;
            color: #e0e5ec;
            transition: all 0.2s ease;
          }
          .table-premium tbody tr:last-child td {
            border-bottom: none;
          }
          .table-premium tbody tr {
            transition: all 0.2s ease;
          }
          .table-premium tbody tr:hover {
            background: rgba(0, 195, 255, 0.05);
            transform: scale(1.002);
          }
          .table-premium tbody tr:hover td {
            color: #fff;
          }
          .align-right { text-align: right; }
          .align-center { text-align: center; }
          .pill {
            display: inline-block;
            padding: 3px 10px;
            border-radius: 16px;
            font-weight: 600;
            font-size: 0.8rem;
            min-width: 50px;
            text-align: center;
          }
          .pill-in { background: rgba(0, 230, 118, 0.1); color: #00e676; border: 1px solid rgba(0, 230, 118, 0.2); }
          .pill-out { background: rgba(255, 61, 113, 0.1); color: #ff3d71; border: 1px solid rgba(255, 61, 113, 0.2); }
          .pill-adj { background: rgba(156, 39, 176, 0.1); color: #e040fb; border: 1px solid rgba(156, 39, 176, 0.2); }
          .pill-neutral { background: rgba(255, 255, 255, 0.05); color: #a0aec0; border: 1px solid rgba(255, 255, 255, 0.1); }
          .col-highlight { background: rgba(0, 195, 255, 0.04); font-weight: bold; color: #00c3ff !important; }
          .col-actual { background: rgba(255, 255, 255, 0.02); font-weight: bold; color: #fff; }
          .badge-danger-glow { background: rgba(255, 61, 113, 0.15); color: #ff3d71; border: 1px solid #ff3d71; box-shadow: 0 0 10px rgba(255, 61, 113, 0.3); }
          .badge-success-glow { background: rgba(0, 230, 118, 0.15); color: #00e676; border: 1px solid #00e676; }
        </style>
      `,A=`
        <thead>
          <tr>
            <th>Material / Produk</th>
            <th class="align-center">UOM</th>
            <th class="align-right">Saldo Awal</th>
            <th class="align-right">Masuk (Gudang)</th>
            <th class="align-right">Retur (Line)</th>
            <th class="align-right">Keluar (OUT)</th>
            <th class="align-center">Relokasi</th>
            <th class="align-right" style="width: 80px;">ADJ</th>
            <th class="align-right col-highlight">Saldo Akhir</th>
            <th class="align-right col-actual">Stok Aktual</th>
            <th class="align-right">Selisih</th>
          </tr>
        </thead>
      `,M=`
        <tbody>
          ${i.map(j=>{const R=j.selisih!==null&&Math.abs(j.selisih)>1e-4,J=R?"background: rgba(255, 61, 113, 0.05); border-left: 3px solid #ff3d71;":"";let W='<span class="pill pill-neutral">0</span>';if(R){const X=j.selisih>0?"+":"";W=`
                <div style="display:flex; align-items:center; gap: 8px; justify-content: flex-end;">
                  <span class="pill ${j.selisih>0?"badge-danger-glow":"badge-warning"}">${X}${g(j.selisih)}</span>
                  <button class="btn-sync" data-mat="${j.material}" data-actual="${j.actualStock||0}" title="Sinkronkan Saldo Buku dengan Stok Aktual">🔄 Fix</button>
                </div>
              `}const G=j.inboundWarehouse>0?`<span class="pill pill-in">+${g(j.inboundWarehouse)}</span>`:'<span class="pill pill-neutral">-</span>',K=j.inboundReturn>0?`<span class="pill pill-in" style="background: rgba(253, 203, 110, 0.1); color: #fdcb6e; border-color: rgba(253, 203, 110, 0.2);">+${g(j.inboundReturn)}</span>`:'<span class="pill pill-neutral">-</span>',Q=j.outbound>0?`<span class="pill pill-out">-${g(j.outbound)}</span>`:'<span class="pill pill-neutral">-</span>';let ee='<span class="pill pill-neutral">-</span>';j.netReloc>0?ee=`<span class="pill pill-in">+${g(j.netReloc)}</span>`:j.netReloc<0&&(ee=`<span class="pill pill-out">${g(j.netReloc)}</span>`);const U=j.adjust!==0?`<span class="pill pill-adj">${j.adjust>0?"+":""}${g(j.adjust)}</span>`:'<span class="pill pill-neutral">-</span>';return`
              <tr style="${J}">
                <td style="font-weight:600; letter-spacing: 0.3px;">${j.material}</td>
                <td class="align-center" style="color: #a0aec0; font-size: 0.75rem;">${j.uom}</td>
                <td class="align-right font-monospace">${g(j.initial)}</td>
                <td class="align-right">${G}</td>
                <td class="align-right">${K}</td>
                <td class="align-right">${Q}</td>
                <td class="align-center">${ee}</td>
                <td class="align-right">${U}</td>
                <td class="align-right col-highlight font-monospace" style="font-size: 0.95rem;">${g(j.final)}</td>
                <td class="align-right col-actual font-monospace" style="font-size: 0.95rem;">${j.actualStock!==null?g(j.actualStock):"-"}</td>
                <td class="align-right">${W}</td>
              </tr>
            `}).join("")}
        </tbody>
      `,O=document.createElement("table");O.className="table table-premium",O.id="mutation-table",O.innerHTML=`
        <style>
          .btn-sync {
            background: rgba(0, 195, 255, 0.15);
            border: 1px solid #00c3ff;
            color: #00c3ff;
            border-radius: 4px;
            padding: 2px 8px;
            font-size: 0.75rem;
            cursor: pointer;
            transition: all 0.2s;
            font-weight: bold;
          }
          .btn-sync:hover {
            background: #00c3ff;
            color: #000;
            box-shadow: 0 0 10px rgba(0, 195, 255, 0.5);
          }
        </style>
        ${H}${A}${M}
      `,c.appendChild(O),setTimeout(()=>{O.querySelectorAll(".btn-sync").forEach(j=>{j.addEventListener("click",async R=>{const J=R.target.getAttribute("data-mat"),W=parseFloat(R.target.getAttribute("data-actual"));if(confirm(`Apakah Anda yakin ingin menyelaraskan saldo buku ${J} menjadi ${W} PCS (sesuai stok fisil aktual)?`)){R.target.disabled=!0,R.target.innerText="...";const G=await PMCStore.reconcileStock(J,W,e.block,e.row);G.success?(ToastComponent.show(`Saldo ${J} berhasil disinkronkan.`,"success"),B()):(ToastComponent.show(G.message,"error"),R.target.disabled=!1,R.target.innerText="🔄 Fix")}})})},0)}P.appendChild(c)}catch(I){console.error("Render Error:",I);const y=document.createElement("div");y.className="section alert alert-danger",y.innerHTML=`⚠️ <strong>Sistem Error:</strong> ${I.message}. Mohon hubungi IT atau refresh halaman.`,P.appendChild(y)}T.appendChild(P),TopbarComponent.render("/transit/mutation")}return{render:B}})();window.StockMutationPage=ut;const mt=(()=>{let e=[],S={currentPage:1,totalPages:1,totalCount:0},B=[];async function T(c=1){try{const o=await PMCStore.getManualSpbs(null,c,20);e=o.data||o||[],S=o.metadata||{currentPage:1,totalPages:1,totalCount:0}}catch(o){console.warn("Failed to load manual SPBs:",o)}(!PMCStore.bomData||PMCStore.bomData.length===0)&&(console.log("[ManualSPB] BOM Data empty, triggering load..."),await PMCStore.loadMasterDataFromAPI());const s=new Set;(PMCStore.bomData||[]).forEach(o=>{(o.components||[]).forEach(n=>s.add(n.name))}),B=Array.from(s).sort(),console.log(`[ManualSPB] Loaded ${B.length} materials from BOM`)}async function P(){if(window.location.hash!=="#/transit/manual-spb")return;ChartWrapper.destroyAll();const c=document.getElementById("page-content");c.innerHTML=`
      <div style="display:flex;align-items:center;justify-content:center;height:300px;color:var(--text-muted);">
        <div class="spinner"></div>
      </div>`,await T(),c.innerHTML="";const s=document.createElement("div");s.className="page-enter";const o=document.createElement("div");o.className="page-header",o.style.cssText="display:flex; justify-content:space-between; align-items:center; background: linear-gradient(135deg, rgba(108, 92, 231, 0.15) 0%, rgba(20, 20, 40, 0) 100%); padding: var(--sp-6); border-radius: var(--radius-lg); border: 1px solid rgba(108, 92, 231, 0.2); margin-bottom: var(--sp-6); box-shadow: 0 10px 30px rgba(0,0,0,0.2);",o.innerHTML=`
      <div>
        <h2 class="page-title" style="font-size:2rem; font-weight:800; background: linear-gradient(to right, #a8c0ff, #3f2b96); -webkit-background-clip: text; -webkit-text-fill-color: transparent; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5)); margin-bottom: 8px;">📋 SPB Manual</h2>
        <p class="page-subtitle" style="color:var(--text-secondary); max-width:600px; line-height:1.5;">Buat permintaan material tambahan di luar jadwal otomatis (untuk persiapan promo, H-1, darurat, dll.)</p>
      </div>
      <button id="btn-create-spb" class="btn btn-primary" style="white-space:nowrap; padding: 12px 24px; font-size: 1.05rem; box-shadow: 0 4px 15px rgba(108, 92, 231, 0.4); transition: transform 0.2s, box-shadow 0.2s;">Buat SPB Manual</button>
    `,s.appendChild(o);const n=document.createElement("div");n.id="spb-form-section",n.className="section glass-card",n.style.padding="var(--sp-5)",n.style.display="none",n.style.marginBottom="var(--sp-5)",n.innerHTML=`
      <div style="position:absolute; top:-20px; left:-20px; right:-20px; bottom:-20px; background:linear-gradient(45deg, rgba(108, 92, 231, 0.1), transparent); border-radius:30px; z-index:-1; filter:blur(20px);"></div>
      <h3 style="margin-bottom:var(--sp-5);font-weight:800;color:var(--text-primary);display:flex;align-items:center;gap:12px; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 16px;">
        <span style="background:rgba(108, 92, 231, 0.2); padding:8px 12px; border-radius:12px; border:1px solid rgba(108, 92, 231, 0.3);">📝</span> Formulir Permintaan Material (SPB)
      </h3>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-5);margin-bottom:var(--sp-6);">
        <div class="form-group">
          <label class="form-label" style="color:var(--accent-light);">Nama Peminta (PPIC)</label>
          <input type="text" id="spb-requester" class="form-control" placeholder="Ketik nama PPIC..." style="background:rgba(0,0,0,0.2); border:1px solid rgba(255,255,255,0.1); padding:12px; color:white;" />
        </div>
        <div class="form-group">
          <label class="form-label" style="color:var(--accent-light);">Alasan / Keterangan</label>
          <input type="text" id="spb-reason" class="form-control" placeholder="Contoh: Persiapan promo besok..." style="background:rgba(0,0,0,0.2); border:1px solid rgba(255,255,255,0.1); padding:12px; color:white;" />
        </div>
        <div class="form-group">
          <label class="form-label" style="color:var(--accent-light);">Target Tanggal</label>
          <input type="date" id="spb-target-date" class="form-control" value="${new Date().toLocaleDateString("en-CA")}" style="background:rgba(0,0,0,0.2); border:1px solid rgba(255,255,255,0.1); padding:12px; color:white;" />
        </div>
        <div class="form-group">
          <label class="form-label" style="color:var(--accent-light);">Shift</label>
          <select id="spb-target-shift" class="form-control" style="background:rgba(0,0,0,0.2); border:1px solid rgba(255,255,255,0.1); padding:12px; color:white; height:48px;">
            <option value="1">Shift 1 (08:00 - 16:00)</option>
            <option value="2">Shift 2 (16:00 - 00:00)</option>
            <option value="3">Shift 3 (00:00 - 08:00)</option>
          </select>
        </div>
      </div>
      <div style="margin-bottom:var(--sp-6); background: rgba(0,0,0,0.15); padding: var(--sp-4); border-radius: var(--radius-md); border: 1px dashed rgba(255,255,255,0.1);">
        <label class="form-label" style="font-weight:800; font-size: 1.1rem; margin-bottom: 16px; display:block; color:var(--text-main);">Daftar Material yang Diminta</label>
        <div id="spb-items-list" style="display:flex;flex-direction:column;gap:var(--sp-3);"></div>
        <button id="btn-add-item" class="btn btn-outline" style="margin-top:var(--sp-4); width:100%; border-style:dashed; color:var(--text-secondary); background:rgba(255,255,255,0.02);">+ Tambah Baris Material</button>
      </div>
      <div style="display:flex;gap:var(--sp-3);justify-content:flex-end;border-top:1px solid rgba(255,255,255,0.05);padding-top:var(--sp-5);">
        <button id="btn-cancel-spb" class="btn" style="background:var(--bg-surface-2);color:var(--text-secondary); padding: 10px 24px;">Batal</button>
        <button id="btn-submit-spb" class="btn btn-success" style="padding: 10px 32px; font-weight:bold; box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);">Simpan & Terbitkan SPB</button>
      </div>
    `,s.appendChild(n);const l=document.createElement("div");if(l.className="section",e.length===0?l.innerHTML=`
        <div class="empty-state" style="padding:var(--sp-8); background: radial-gradient(circle at center, rgba(108, 92, 231, 0.1) 0%, transparent 70%); border: 1px dashed rgba(108, 92, 231, 0.3); border-radius: var(--radius-xl);">
          <div style="font-size:4rem;margin-bottom:var(--sp-4); filter: drop-shadow(0 4px 10px rgba(0,0,0,0.3)); animation: float 3s ease-in-out infinite;"></div>
          <div style="font-weight:800;font-size:1.4rem;color:var(--text-primary);margin-bottom:var(--sp-2);">Belum Ada SPB Manual Aktif</div>
          <div style="color:var(--text-secondary); max-width:400px; margin: 0 auto;">Tidak ada permintaan material di luar jadwal saat ini. Klik tombol di atas jika ada kebutuhan mendesak.</div>
          <style>@keyframes float { 0% { transform: translateY(0px); } 50% { transform: translateY(-10px); } 100% { transform: translateY(0px); } }</style>
        </div>
      `:e.forEach(a=>{const r=document.createElement("div");r.className="glass-card",r.style.padding="0",r.style.marginBottom="var(--sp-5)",r.style.overflow="hidden",r.style.transition="transform 0.2s, box-shadow 0.2s";const k=a.status==="completed",h=k?"var(--success-color)":"var(--accent-color)",p=k?"rgba(16, 185, 129, 0.1)":"rgba(108, 92, 231, 0.1)";r.onmouseover=()=>{r.style.transform="translateY(-2px)",r.style.boxShadow=`0 10px 30px ${p}`},r.onmouseout=()=>{r.style.transform="translateY(0)",r.style.boxShadow="none"};const d=k?'<span class="badge badge-success" style="padding:6px 12px; font-weight:bold; box-shadow: 0 2px 8px rgba(16,185,129,0.3);">✅ Selesai</span>':'<span class="badge badge-primary" style="padding:6px 12px; font-weight:bold; background: linear-gradient(45deg, var(--accent-color), var(--primary-color)); box-shadow: 0 2px 8px rgba(108,92,231,0.3);">🔄 Sedang Diproses</span>',x=new Date(a.createdAt).toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});let E="";(a.items||[]).forEach((b,v)=>{const m=b.qtyPallets>0?Math.round(b.scannedPallets/b.qtyPallets*100):0,f=b.qtyPallets>0?Math.round(b.receivedPallets/b.qtyPallets*100):0,i=b.scannedPallets>=b.qtyPallets,t=b.receivedPallets>=b.qtyPallets,w=b.scannedPallets>b.receivedPallets;let C="",g="var(--accent-color)";t?(C='<div style="background:rgba(16,185,129,0.1); color:var(--success-color); padding:8px 16px; border-radius:8px; font-weight:bold; border:1px solid rgba(16,185,129,0.2);">✅ Selesai</div>',g="var(--success-color)"):w?(C='<div style="background:rgba(108, 92, 231, 0.1); color:var(--accent-light); padding:8px 16px; border-radius:8px; font-weight:bold; border:1px solid rgba(108, 92, 231, 0.3); animation: pulse 2s infinite;">🚚 Di Jalan</div>',g="var(--accent-color)"):(C='<div style="background:rgba(255,255,255,0.05); color:var(--text-muted); padding:8px 16px; border-radius:8px; font-weight:bold; border:1px solid rgba(255,255,255,0.1);">⏳ Antre Scan</div>',g="rgba(255,255,255,0.2)"),E+=`
            <div style="background: ${v%2===0?"rgba(0,0,0,0.2)":"rgba(255,255,255,0.02)"}; padding: 16px 20px; display:flex; align-items:center; gap:var(--sp-4); border-left: 4px solid ${g};">
              <div style="flex:1;">
                <div style="font-weight:800; font-size:1.05rem; color:var(--text-main); margin-bottom:4px;">${b.materialName}</div>
                
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px; margin-bottom:8px;">
                  <div>
                    <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:var(--text-secondary); margin-bottom:4px;">
                      <span>1. Scan Gudang (Dispatch)</span>
                      <span>${b.scannedPallets}/${b.qtyPallets}</span>
                    </div>
                    <div style="height:4px; background:rgba(0,0,0,0.3); border-radius:2px; overflow:hidden;">
                      <div style="height:100%; width:${m}%; background:${i?"var(--success-color)":"var(--accent-color)"}; opacity:0.6;"></div>
                    </div>
                  </div>
                  <div>
                    <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:var(--text-secondary); margin-bottom:4px;">
                      <span>2. Terima Transit (Receipt)</span>
                      <span><strong>${b.receivedPallets}</strong>/${b.qtyPallets}</span>
                    </div>
                    <div style="height:4px; background:rgba(0,0,0,0.3); border-radius:2px; overflow:hidden;">
                      <div style="height:100%; width:${f}%; background:${t?"var(--success-color)":"var(--primary-color)"}; box-shadow: 0 0 5px ${t?"var(--success-color)":"transparent"};"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div style="min-width:120px; text-align:right;">
                ${C}
              </div>
            </div>
          `}),r.innerHTML=`
          <div style="background: ${p}; padding: 16px 20px; border-bottom: 1px solid rgba(255,255,255,0.05); display:flex; justify-content:space-between; align-items:center; border-left: 4px solid ${h};">
            <div>
              <div style="display:flex; align-items:center; gap: 16px; margin-bottom: 6px;">
                <span style="font-weight:900; font-size:1.25rem; color:var(--text-primary); text-shadow: 0 2px 4px rgba(0,0,0,0.5); font-family: monospace;">${a.spbNumber}</span>
                ${d}
              </div>
              <div style="font-size:0.85rem; color:var(--accent-light); opacity:0.9; margin-bottom:4px; display:flex; gap:8px; flex-wrap:wrap;">
                <span style="background:rgba(0,0,0,0.2); padding:2px 8px; border-radius:4px;">👤 ${a.requestedBy}</span>
                <span style="background:rgba(0,0,0,0.2); padding:2px 8px; border-radius:4px;">🕒 Dibuat: ${x}</span>
                ${a.targetDate?`<span style="background:rgba(108,92,231,0.3); color:#fff; padding:2px 8px; border-radius:4px; border:1px solid rgba(108,92,231,0.5);">📅 Target: <strong>${new Date(a.targetDate).toLocaleDateString("id-ID")}</strong></span>`:""}
                ${a.targetShift?`<span style="background:rgba(108,92,231,0.3); color:#fff; padding:2px 8px; border-radius:4px; border:1px solid rgba(108,92,231,0.5);">⏱ Shift: <strong>${a.targetShift}</strong></span>`:""}
              </div>
              ${a.reason?`<div style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:4px;">💬 "${a.reason}"</div>`:""}
            </div>
            ${k?"":`<button class="btn btn-delete-spb" data-spb-id="${a.id}" style="background:rgba(239,68,68,0.15); color:var(--danger-color); border:1px solid rgba(239,68,68,0.3); font-size:1rem; padding:8px 12px; border-radius:8px; transition:all 0.2s;" onmouseover="this.style.background='rgba(239,68,68,0.3)'" onmouseout="this.style.background='rgba(239,68,68,0.15)'" title="Batalkan SPB">🗑️</button>`}
          </div>
          <div style="display:flex; flex-direction:column;">
            ${E}
          </div>
        `,l.appendChild(r)}),S&&S.totalPages>1){const a=document.createElement("div");a.style.cssText="display:flex; justify-content:space-between; align-items:center; margin-top:var(--sp-4); padding: var(--sp-3);",a.innerHTML=`
        <div style="font-size:14px; color:var(--text-muted);">
          Halaman ${S.currentPage} dari ${S.totalPages} (Total ${S.totalCount} SPB)
        </div>
        <div style="display:flex; gap:var(--sp-2);">
          <button class="btn btn-sm btn-secondary" id="spb-prev-page" ${S.currentPage<=1?"disabled":""}>&laquo; Sebelumnya</button>
          <button class="btn btn-sm btn-secondary" id="spb-next-page" ${S.currentPage>=S.totalPages?"disabled":""}>Selanjutnya &raquo;</button>
        </div>
      `,l.appendChild(a)}s.appendChild(l),c.appendChild(s),setTimeout(()=>{const a=document.getElementById("btn-create-spb"),r=document.getElementById("spb-form-section");a&&r&&a.addEventListener("click",()=>{r.style.display=r.style.display==="none"?"block":"none",r.style.display==="block"&&I()});const k=document.getElementById("btn-cancel-spb");k&&k.addEventListener("click",()=>{r.style.display="none",document.getElementById("spb-items-list").innerHTML=""});const h=document.getElementById("btn-add-item");h&&h.addEventListener("click",I);const p=document.getElementById("btn-submit-spb");p&&p.addEventListener("click",y),document.querySelectorAll(".btn-delete-spb").forEach(E=>{E.addEventListener("click",async()=>{const b=E.getAttribute("data-spb-id");if(confirm("Hapus SPB Manual ini?"))try{const v=await PMCStore.deleteManualSpb(b);v.success?(ToastComponent.show(v.message,"success"),await P()):ToastComponent.show(v.message,"danger")}catch{ToastComponent.show("Gagal menghapus SPB","danger")}})});const d=document.getElementById("spb-prev-page"),x=document.getElementById("spb-next-page");d&&d.addEventListener("click",async()=>{await T(S.currentPage-1),P()}),x&&x.addEventListener("click",async()=>{await T(S.currentPage+1),P()})},0),TopbarComponent.render("/transit/manual-spb")}function I(){const c=document.getElementById("spb-items-list");if(!c)return;const s=document.createElement("div");s.className="spb-item-row",s.style.cssText="display:grid; grid-template-columns: minmax(150px, 1fr) 100px 130px 44px; gap:16px; align-items:end; width:100%; background:rgba(255,255,255,0.03); padding:12px; border-radius:12px; border:1px solid rgba(255,255,255,0.05); transition:background 0.2s; box-sizing:border-box;",s.onmouseover=()=>s.style.background="rgba(255,255,255,0.06)",s.onmouseout=()=>s.style.background="rgba(255,255,255,0.03)";let o='<option value="" style="color:#ffffff; background:#1a1a2e;">-- Pilih --</option>';B.forEach(n=>{o+=`<option value="${n}" style="color:#ffffff; background:#1a1a2e;">${n}</option>`}),s.innerHTML=`
      <div class="form-group" style="margin:0;">
        <label class="form-label" style="font-size:0.75rem; color:var(--text-secondary);">Material</label>
        <select class="form-control spb-mat-select" style="width:100%; box-sizing:border-box; background:var(--bg-main); border:1px solid rgba(108,92,231,0.3); color:white;">${o}</select>
      </div>
      <div class="form-group" style="margin:0;">
        <label class="form-label" style="font-size:0.75rem; color:var(--text-secondary);">Jml Palet</label>
        <input type="number" class="form-control spb-qty-input" min="1" value="1" style="width:100%; box-sizing:border-box; background:var(--bg-main); text-align:center; font-weight:bold; color:var(--accent-light);" />
      </div>
      <div class="form-group" style="margin:0;">
        <label class="form-label" style="font-size:0.75rem; color:var(--text-secondary);">Total Pcs (Opsi)</label>
        <input type="number" class="form-control spb-pcs-input" min="0" placeholder="Isi Pcs" style="width:100%; box-sizing:border-box; background:var(--bg-main); border:1px solid rgba(255,255,255,0.1); color:white;" />
      </div>
      <div style="padding-bottom:1px; display:flex; justify-content:flex-end;">
        <button class="btn" style="background:rgba(239,68,68,0.1);color:var(--danger-color);padding:0;width:44px;font-size:1.2rem;height:38px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(239,68,68,0.3);border-radius:var(--radius-md);cursor:pointer;transition:all 0.2s;" onmouseover="this.style.background='rgba(239,68,68,0.2)'" onmouseout="this.style.background='rgba(239,68,68,0.1)'" title="Hapus Baris" onclick="this.closest('.spb-item-row').remove()">✖</button>
      </div>
    `,c.appendChild(s)}async function y(){const c=document.getElementById("btn-submit-spb"),s=document.getElementById("spb-requester").value.trim(),o=document.getElementById("spb-reason").value.trim(),n=document.getElementById("spb-target-date").value,l=parseInt(document.getElementById("spb-target-shift").value);if(!s){ToastComponent.show("Masukkan nama peminta (PPIC)","warning");return}const a=document.querySelectorAll(".spb-item-row"),r=[];if(a.forEach(k=>{const h=k.querySelector(".spb-mat-select").value,p=parseInt(k.querySelector(".spb-qty-input").value)||0,d=parseInt(k.querySelector(".spb-pcs-input").value)||null;h&&p>0&&r.push({materialName:h,qtyPallets:p,qtyPcs:d})}),r.length===0){ToastComponent.show("Tambahkan minimal 1 material","warning");return}if(c){if(c.disabled)return;c.disabled=!0,c.textContent="Memproses..."}try{const k=await PMCStore.saveManualSpb({requestedBy:s,reason:o,items:r,targetDate:n,targetShift:l});k.success?(ToastComponent.show(k.message,"success"),await P()):(ToastComponent.show(k.message,"danger"),c&&(c.disabled=!1,c.textContent="Simpan & Terbitkan SPB"))}catch{ToastComponent.show("Gagal membuat SPB Manual","danger"),c&&(c.disabled=!1,c.textContent="🚀 Simpan & Terbitkan SPB")}}return{render:P}})();window.ManualSpbPage=mt;const gt=(()=>{let e=null,S=null,B=0,T=null,P=[],I=!1,y=null,c=0;const s=15e3,o=[{url:"#/dashboard",id:"rings"},{url:"#/transit/info",id:"top"},{url:"#/dashboard?view=delivery",id:"top"},{url:"#/distribution?view=tv",id:"top"},{url:"#/dashboard",id:"top"}],n=12,l=5e3,a=8e3;function r(){const f=new Date;if(f.getHours()<7){const t=new Date(f);return t.setDate(f.getDate()-1),t.toISOString().split("T")[0]}return f.toISOString().split("T")[0]}function k(f){if(!f)return{block:"?",row:"?"};const i=PMCStore.getTransitInfo();let t="?",w="?";return(i.blocks||[]).forEach(C=>{C.rows.forEach(g=>{g.id===f&&(t=C.blockCode!==void 0?C.blockCode:C.id,w=g.rowNumber!==void 0?g.rowNumber:g.id)})}),{block:t,row:w}}async function h(){const f=[];let i=!1;try{const t=r(),w=new Date,C=w.getHours()*60+w.getMinutes(),g=ShiftConfig.detectCurrentShift(t,C);(PMCStore.activeDeliveries||[]).forEach(H=>{if(H.status==="preparing"||H.status==="delivering"){let A=0,M=0,O=0;if((H.items||[]).forEach(R=>{const J=parseFloat(R.requiredPallets||R.required||R.planned||0);A+=J,(R.scans||[]).forEach(W=>{W.barcode&&W.barcode!=="-"&&(PMCStore.usedBarcodes.has(W.barcode)?M++:O++)})}),A>0&&M>=A)return;O>0&&(i=!0),(H.items||[]).forEach(R=>{(R.scans||[]).forEach(W=>{if(W.barcode&&W.barcode!=="-"){const G=PMCStore.usedBarcodes.has(W.barcode),K=k(W.targetBlockRowId);f.push({type:"delivery",barcode:W.barcode,material:R.material||R.materialName,pcs:W.pcs||"-",supplier:W.supplier||"-",blockLabel:`B${K.block}.${K.row}`,targetBlockRowId:W.targetBlockRowId,spbNumber:null,timestamp:W.createdAt||H.createdAt,displayStatus:H.status==="preparing"?"Loading":"Otw",isReceived:G,slotId:H.slotId})}})})}})}catch(t){console.warn("[TVDashboard] Error fetching deliveries:",t)}try{const t=await fetch(`${PMCStore.API_BASE}/manual-spb`);t.ok&&(await t.json()).forEach(C=>{if(C.status==="completed")return;let g=0;(C.items||[]).forEach(L=>{(L.scans||[]).forEach(H=>{const A=H.status==="received"||PMCStore.usedBarcodes.has(H.barcode);A||g++;const M=k(H.targetBlockRowId);f.push({type:"manual",barcode:H.barcode||"-",material:L.materialName,pcs:H.pcs||"-",supplier:H.supplier||"-",blockLabel:`B${M.block}.${M.row}`,targetBlockRowId:H.targetBlockRowId,spbNumber:C.spbNumber,timestamp:H.createdAt,isReceived:A})})}),g>0&&(i=!0)})}catch(t){console.warn("[TVDashboard] Error fetching manual SPB:",t)}return f.sort((t,w)=>t.isReceived!==w.isReceived?t.isReceived?1:-1:!t.timestamp||!w.timestamp?0:new Date(w.timestamp)-new Date(t.timestamp)),{items:f,hasActiveProcess:i}}async function p(){if(window.location.hash!=="#/tv/inbound")return;ChartWrapper.destroyAll(),m(),B=0;const f=document.getElementById("page-content"),i=document.getElementById("sidebar"),t=document.getElementById("topbar"),w=document.getElementById("main");i&&(i.style.display="none"),t&&(t.style.display="none"),w&&(w.style.marginLeft="0",w.style.paddingTop="0"),f.style.cssText="padding:0;max-width:100%;width:100vw;height:100vh;overflow:hidden;",f.innerHTML=`
      <div id="tv-screensaver-container" style="display:none; position:fixed; top:0; left:0; width:100vw; height:100vh; z-index:9999; background:#060610;">
          <iframe id="tv-screensaver-iframe" src="about:blank" style="width:100%; height:100%; border:none;"></iframe>
      </div>
      <div id="tv-root" style="
        width:100vw; height:100vh; 
        background: #060610;
        display:flex; flex-direction:column;
        font-family: 'Outfit', 'Inter', sans-serif;
        color: #e6e6e6;
        overflow: hidden;
      ">
        <!-- Header -->
        <div style="
          padding: 16px 30px;
          display: flex; justify-content: space-between; align-items: center;
          border-bottom: 2px solid rgba(108, 92, 231, 0.3);
          background: linear-gradient(135deg, rgba(108, 92, 231, 0.12), rgba(0,0,0,0));
          flex-shrink: 0;
        ">
          <div style="display:flex; align-items:center; gap:16px;">
            <span style="font-size:2rem;"></span>
            <div>
              <div style="font-size:1.6rem; font-weight:900; 
                background: linear-gradient(90deg, #a8c0ff, #3f2b96); 
                -webkit-background-clip: text; -webkit-text-fill-color: transparent;
                letter-spacing: 1px;">KEDATANGAN BARANG — TRANSIT</div>
              <div style="font-size:0.85rem; color:rgba(255,255,255,0.35);">Panduan penempatan barang ke blok tujuan</div>
            </div>
          </div>
          <div id="tv-debug" style="font-size:0.6rem; color:rgba(255,255,255,0.1); max-width:200px; overflow:hidden;"></div>
          <div style="text-align:right;">
            <div id="tv-clock" style="font-size:2.2rem; font-weight:800; font-family:monospace; color:#a8c0ff; text-shadow: 0 0 10px rgba(168,192,255,0.4);"></div>
            <div id="tv-date" style="font-size:0.85rem; color:rgba(255,255,255,0.3);"></div>
          </div>
        </div>

        <!-- Main Split: Left List + Right Map -->
        <div style="flex:1; display:flex; overflow:hidden;">
          
          <!-- LEFT: Daftar Antrean (60%) -->
          <div style="flex:0 0 58%; display:flex; flex-direction:column; border-right: 2px solid rgba(108,92,231,0.15);">
            <!-- Table Header -->
            <div style="
              display: grid;
              grid-template-columns: 50px 220px 1fr 100px 80px 130px;
              padding: 10px 20px;
              background: rgba(108, 92, 231, 0.06);
              border-bottom: 1px solid rgba(255,255,255,0.06);
              font-size: 0.75rem;
              font-weight: 700;
              color: rgba(168,192,255,0.7);
              text-transform: uppercase;
              letter-spacing: 2px;
              flex-shrink: 0;
            ">
              <div>#</div>
              <div>BARCODE</div>
              <div>MATERIAL</div>
              <div style="text-align:center;">STATUS</div>
              <div style="text-align:center;">PCS</div>
              <div style="text-align:center;">BLOK</div>
            </div>
            <div id="tv-list" style="flex:1; overflow:hidden;"></div>
            <div id="tv-footer" style="
              padding: 8px 20px; display:flex; justify-content:space-between; align-items:center;
              border-top: 1px solid rgba(255,255,255,0.04); background:rgba(0,0,0,0.3); flex-shrink:0;
            ">
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="width:8px;height:8px;border-radius:50%;background:#10b981;display:inline-block;animation:tvPulse 2s infinite;"></span>
                <span style="color:rgba(255,255,255,0.3);font-size:0.8rem;">Live</span>
              </div>
              <div id="tv-page-info" style="color:rgba(255,255,255,0.3);font-size:0.8rem;"></div>
              <div id="tv-total-info" style="color:rgba(255,255,255,0.4);font-size:0.85rem;font-weight:600;"></div>
            </div>
          </div>

          <!-- RIGHT: Peta Blok (42%) -->
          <div style="flex:1; display:flex; flex-direction:column; background:rgba(0,0,0,0.2);">
            <div style="padding:12px 20px; font-size:0.85rem; font-weight:700; color:rgba(168,192,255,0.6); text-transform:uppercase; letter-spacing:2px; border-bottom:1px solid rgba(255,255,255,0.04); flex-shrink:0;">
              🗺️ DENAH BLOK TRANSIT
            </div>
            <div id="tv-map" style="flex:1; padding:16px; overflow:auto; display:flex; flex-wrap:wrap; align-content:flex-start; gap:10px;"></div>
          </div>
        </div>
      </div>

      <style>
        @keyframes tvPulse { 0%,100% { opacity:1; } 50% { opacity:0.3; } }
        @keyframes tvSlideIn { from { opacity:0; transform:translateX(-20px); } to { opacity:1; transform:translateX(0); } }
        @keyframes tvGlow {
          0%,100% { box-shadow: 0 0 8px rgba(251,191,36,0.4), inset 0 0 6px rgba(251,191,36,0.1); border-color: rgba(251,191,36,0.6); }
          50% { box-shadow: 0 0 20px rgba(251,191,36,0.8), inset 0 0 12px rgba(251,191,36,0.2); border-color: rgba(251,191,36,1); }
        }
        @keyframes tvGlowManual {
          0%,100% { box-shadow: 0 0 8px rgba(168,85,247,0.4), inset 0 0 6px rgba(168,85,247,0.1); border-color: rgba(168,85,247,0.6); }
          50% { box-shadow: 0 0 20px rgba(168,85,247,0.8), inset 0 0 12px rgba(168,85,247,0.2); border-color: rgba(168,85,247,1); }
        }
        @keyframes tvTickPulse {
          0% { transform: scale(1); opacity: 0.7; }
          100% { transform: scale(1.3); opacity: 1; text-shadow: 0 0 10px rgba(34,197,94,0.6); }
        }
      </style>
    `;function C(){const g=new Date,L=document.getElementById("tv-clock"),H=document.getElementById("tv-date");L&&(L.textContent=g.toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit",second:"2-digit"})),H&&(H.textContent=g.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}C(),S=setInterval(C,1e3),await d(),e=setInterval(d,l),T=setInterval(()=>{B++,b(P)},a),window.addEventListener("hashchange",m,{once:!0})}async function d(){try{await PMCStore.loadActiveDeliveriesFromAPI(),await PMCStore.loadTransitInfoFromAPI();const{items:f,hasActiveProcess:i}=await h();P=f,f.length===0&&!i?I||x():(I&&E(),b(f),v(f))}catch(f){console.warn("[TVDashboard] Refresh error:",f)}}function x(){I=!0,c=0;const f=document.getElementById("tv-screensaver-container"),i=document.getElementById("tv-screensaver-iframe"),t=document.getElementById("tv-root");if(f&&i&&t){f.style.display="block",t.style.display="none";const w=()=>{const C=o[c];i.src=window.location.origin+window.location.pathname+C.url,i.onload=()=>{if(C.id==="rings"){let g=0;const L=setInterval(()=>{try{const H=i.contentDocument.querySelectorAll("h3");for(let A of H)if(A.textContent.includes("Persentase Pengiriman Harian per Shift")){A.scrollIntoView({behavior:"smooth",block:"center"}),clearInterval(L);return}}catch{}++g>10&&clearInterval(L)},300)}}};w(),y=setInterval(()=>{c=(c+1)%o.length,w()},s)}}function E(){I=!1,y&&(clearInterval(y),y=null);const f=document.getElementById("tv-screensaver-container"),i=document.getElementById("tv-root");if(f&&i){f.style.display="none",i.style.display="flex";const t=document.getElementById("tv-screensaver-iframe");t&&(t.src="about:blank")}}function b(f){const i=document.getElementById("tv-list"),t=document.getElementById("tv-page-info"),w=document.getElementById("tv-total-info");if(!i)return;if(f.length===0){i.innerHTML=`
        <div style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:16px; height:100%;">
          <div style="font-size:4rem; animation:tvPulse 3s ease-in-out infinite;"></div>
          <div style="font-size:1.6rem; font-weight:800; color:#10b981;">SEMUA DITERIMA</div>
          <div style="font-size:0.95rem; color:rgba(255,255,255,0.3);">Menunggu pengiriman berikutnya...</div>
        </div>`,t&&(t.textContent=""),w&&(w.textContent="");return}const C=Math.ceil(f.length/n);B>=C&&(B=0);const g=B*n,L=f.slice(g,g+n),H=JSON.stringify(L.map(M=>({b:M.barcode,r:M.isReceived,s:M.displayStatus})));if(i.getAttribute("data-hash")===H){t&&(t.textContent=C>1?`Hal ${B+1}/${C}`:""),w&&(w.textContent=`📦 ${f.length} palet`);return}i.setAttribute("data-hash",H);let A="";L.forEach((M,O)=>{const j=g+O+1,R=M.type==="manual",J=M.isReceived,W=J?"0.4":"1",G=O%2===0?"rgba(255,255,255,0.015)":"rgba(0,0,0,0.1)",K=R?'<span style="background:rgba(168,85,247,0.25);color:#c4b5fd;padding:2px 6px;border-radius:4px;font-size:0.65rem;font-weight:700;">SPB</span>':"",Q=M.displayStatus==="Loading"?"#fbbf24":M.displayStatus==="Wait"?"#a0aec0":"#10b981",ee=M.displayStatus||(R?"Manual":"Otw"),U=J?'<span style="font-size:1.8rem; color:#22c55e; animation: tvTickPulse 1.5s infinite alternate;">&#10004;</span>':`<span style="font-size:0.7rem; font-weight:800; padding:4px 10px; border-radius:6px; background:rgba(0,0,0,0.3); color:${Q}; border:1px solid ${Q}; text-transform:uppercase;">${ee}</span>`;A+=`
        <div style="
          display:grid; grid-template-columns:50px 220px 1fr 100px 80px 130px;
          padding:6px 20px; background:${G};
          border-bottom:1px solid rgba(255,255,255,0.03);
          align-items:center;
          opacity: ${W};
          transition: opacity 0.5s ease;
          animation:tvSlideIn 0.3s ease ${O*.04}s both;
        ">
          <div style="font-size:1.1rem;font-weight:900;color:rgba(255,255,255,0.2);font-family:monospace;">${String(j).padStart(2,"0")}</div>
          <div>
            <div style="font-size:1.45rem;font-weight:900;color:#fff;font-family:monospace;letter-spacing:1px;text-shadow:0 0 10px rgba(255,255,255,0.1);">${M.barcode}</div>
            <div style="margin-top:2px;">${K} ${M.spbNumber?`<span style="font-size:0.65rem;color:rgba(255,255,255,0.25);">${M.spbNumber}</span>`:""}</div>
          </div>
          <div>
            <div style="font-size:1.05rem;font-weight:800;color:#fff;">${M.material}</div>
          </div>
          <div style="text-align:center;">
             ${U}
          </div>
          <div style="text-align:center;font-size:1.05rem;font-weight:800;color:#fbbf24;">${M.pcs}</div>
          <div style="text-align:center;">
            <span style="
              display:inline-block; font-size:1.3rem; font-weight:900; color:#fff;
              background:linear-gradient(135deg, rgba(108,92,231,0.35), rgba(59,130,246,0.25));
              padding:4px 14px; border-radius:8px;
              border:2px solid rgba(108,92,231,0.5);
              animation:${R?"tvGlowManual":"tvGlow"} 2s ease-in-out infinite;
              letter-spacing:1px; min-width:70px;
            ">${M.blockLabel}</span>
          </div>
        </div>`}),i.innerHTML=A,t&&(t.textContent=C>1?`Hal ${B+1}/${C}`:""),w&&(w.textContent=`📦 ${f.length} palet menunggu`)}function v(f){const i=document.getElementById("tv-map");if(!i)return;const t=PMCStore.getBlockLayout();if(!t||t.length===0){i.innerHTML='<div style="color:rgba(255,255,255,0.3);padding:20px;">Belum ada konfigurasi blok.</div>';return}const w={};f.forEach(H=>{H.targetBlockRowId&&(w[H.targetBlockRowId]||(w[H.targetBlockRowId]=[]),w[H.targetBlockRowId].push(H))});const C={};(PMCStore.getTransitInfo().blocks||[]).forEach(H=>{H.rows.forEach(A=>{w[A.id]&&(C[H.id]||(C[H.id]={count:0,materials:new Set}),C[H.id].count+=w[A.id].length,w[A.id].forEach(M=>C[H.id].materials.add(M.material)))})});let L="";t.forEach(H=>{const A=H.blockCode||H.id,M=C[H.id],O=M&&M.count>0,j=O?"border:2px solid rgba(251,191,36,0.6); animation:tvGlow 2s ease-in-out infinite;":"border:1px solid rgba(255,255,255,0.08);",R=O?"background:linear-gradient(135deg, rgba(251,191,36,0.08), rgba(0,0,0,0.3));":"background:rgba(255,255,255,0.02);";let J="";(H.rows||[]).forEach(W=>{if(!W.material)return;W.rowNumber||W.id;const G=w[W.id],K=G&&G.length>0,Q=K?"rgba(251,191,36,0.12)":"rgba(255,255,255,0.03)",ee=K?"1px solid rgba(251,191,36,0.4)":"1px solid rgba(255,255,255,0.05)",U=K?"#fbbf24":"rgba(255,255,255,0.4)",X=W.material.length>14?W.material.substring(0,12)+"..":W.material;J+=`
          <div style="
            padding:4px 6px; background:${Q}; border:${ee}; border-radius:4px;
            display:flex; justify-content:space-between; align-items:center; gap:4px;
            ${K?"animation:tvGlow 2s ease-in-out infinite;":""}
          ">
            <span style="font-size:0.6rem; color:${U}; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:90px;" title="${W.material}">${X}</span>
            ${K?`<span style="background:rgba(251,191,36,0.3);color:#fbbf24;font-size:0.6rem;font-weight:900;padding:1px 5px;border-radius:3px;white-space:nowrap;">🚚 ${G.length}</span>`:""}
          </div>`}),L+=`
        <div style="
          ${R} ${j}
          border-radius:10px; padding:8px; min-width:150px; max-width:200px;
          flex: 1 1 150px;
          transition: all 0.3s;
        ">
          <div style="
            display:flex; justify-content:space-between; align-items:center;
            margin-bottom:6px; padding-bottom:4px; border-bottom:1px solid rgba(255,255,255,0.06);
          ">
            <span style="font-size:1.1rem; font-weight:900; color:${O?"#fbbf24":"rgba(255,255,255,0.5)"};">B${A}</span>
            ${O?`<span style="background:rgba(251,191,36,0.25);color:#fbbf24;font-size:0.7rem;font-weight:800;padding:2px 8px;border-radius:6px;">📦 ${M.count}</span>`:""}
          </div>
          <div style="display:flex; flex-direction:column; gap:3px;">
            ${J||'<div style="font-size:0.6rem;color:rgba(255,255,255,0.15);text-align:center;padding:4px;">Kosong</div>'}
          </div>
        </div>`}),i.innerHTML=L}function m(){E(),e&&(clearInterval(e),e=null),T&&(clearInterval(T),T=null),S&&(clearInterval(S),S=null);const f=document.getElementById("sidebar"),i=document.getElementById("topbar"),t=document.getElementById("main"),w=document.getElementById("page-content");f&&(f.style.display=""),i&&(i.style.display=""),t&&(t.style.marginLeft="",t.style.paddingTop=""),w&&(w.style.cssText="")}return{render:p}})();window.TvDashboardPage=gt;const ht=(()=>{let e=!1,S="",B="";function T(){if(window.location.hash!=="#/transit/relocation")return;ChartWrapper.destroyAll();const I=document.getElementById("page-content");I.innerHTML=`
      <div class="page-content">
        <div class="page-header" style="display:flex; justify-content:space-between; align-items:center; background: linear-gradient(135deg, rgba(236, 72, 153, 0.15) 0%, rgba(20, 20, 40, 0) 100%); padding: var(--sp-6); border-radius: var(--radius-lg); border: 1px solid rgba(236, 72, 153, 0.2); margin-bottom: var(--sp-6); box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
          <div>
            <h2 class="page-title" style="font-size:2rem; font-weight:800; background: linear-gradient(to right, #fbc2eb, #a6c1ee); -webkit-background-clip: text; -webkit-text-fill-color: transparent; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5)); margin-bottom: 8px;">🔄 Relokasi Internal Transit</h2>
            <p class="page-subtitle" style="color:var(--text-secondary); max-width:600px; line-height:1.5;">Pindahkan letak palet (barcode) antar blok dan baris di dalam area transit.</p>
          </div>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap: var(--sp-6);">
          <!-- Kiri: Scan -->
          <div class="glass-card" style="padding: var(--sp-5);">
            <h3 style="margin-bottom: var(--sp-4); color: var(--text-primary); font-weight: 700; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 10px;">1. Validasi Barcode Palet</h3>
            <div class="form-group">
              <label class="form-label" style="font-weight:600;">Scan / Ketik Barcode</label>
              <div id="barcode-input-container" style="display:flex; gap:8px; align-items:stretch;">
                <input type="text" id="relocate-barcode" class="form-control" placeholder="Scan Barcode Palet..." autofocus style="flex:1; font-size: 1.2rem; padding: 16px; background: rgba(0,0,0,0.2); font-family: monospace; color: #fff;" />
              </div>
              <div id="barcode-info" style="margin-top: 16px; min-height: 80px; padding: 16px; border-radius: 8px; background: rgba(255,255,255,0.03); border: 1px dashed rgba(255,255,255,0.1); font-size: 0.9rem;">
                 <span style="color:var(--text-secondary);">Silakan scan barcode untuk melihat lokasi saat ini...</span>
              </div>
            </div>
          </div>

          <!-- Kanan: Tujuan -->
          <div class="glass-card" style="padding: var(--sp-5);" id="target-section">
            <h3 style="margin-bottom: var(--sp-4); color: var(--text-primary); font-weight: 700; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 10px;">2. Tujuan Pindah Blok</h3>
            
            <div class="form-group">
              <label class="form-label" style="font-weight:600;">Pilih Blok & Baris Tujuan</label>
              <select id="relocate-target" class="form-control" disabled style="font-size: 1.1rem; padding: 12px; background: rgba(0,0,0,0.2); color: #fff;">
                <option value="" style="color:#fff; background:#1a1a2e;">-- Menunggu Scan Barcode --</option>
              </select>
            </div>

            <button id="btn-submit-relocate" class="btn btn-primary" disabled style="width: 100%; padding: 16px; font-size: 1.1rem; margin-top: var(--sp-4); font-weight: bold; background: linear-gradient(45deg, #ec4899, #8b5cf6); border: none; box-shadow: 0 4px 15px rgba(236,72,153,0.3);">
              Pindahkan Palet Secara Sistem
            </button>
          </div>
        </div>
      </div>
    `,setTimeout(P,0)}function P(){const I=document.getElementById("relocate-barcode"),y=document.getElementById("barcode-input-container"),c=document.getElementById("relocate-target"),s=document.getElementById("btn-submit-relocate"),o=document.getElementById("barcode-info");if(!I||!c||!s||!o)return;if(window.CameraScanner&&y){const r=CameraScanner.createScanButton(I);y.appendChild(r)}I.addEventListener("input",r=>{const k=r.target.value.trim();k.length>=5?n(k):a()}),s.addEventListener("click",async()=>{if(e)return;const r=c.value;if(!r){ToastComponent.show("Pilih blok & baris tujuan terlebih dahulu!","warning");return}e=!0,s.innerHTML='<div class="spinner" style="width:20px;height:20px;border-width:2px;display:inline-block;"></div> Memproses...',s.disabled=!0;try{const k=await PMCStore.relocateTransitPallet(S,r);k.success?(ToastComponent.show("Palet berhasil dipindahkan!","success"),I.value="",a(),PMCStore.init&&PMCStore.init(),PMCStore.loadTransitInfoFromAPI&&PMCStore.loadTransitInfoFromAPI(),PMCStore.loadTransitInventoryFromAPI&&PMCStore.loadTransitInventoryFromAPI()):(ToastComponent.show(k.message||"Gagal merelokasi.","error"),s.innerHTML="🚀 Pindahkan Palet Secara Sistem",s.disabled=!1)}catch(k){ToastComponent.show(k.message||"Terjadi kesalahan koneksi server.","error"),s.innerHTML="🚀 Pindahkan Palet Secara Sistem",s.disabled=!1}finally{e=!1}});function n(r){const k=PMCStore.transitInventory.find(p=>p.barcode===r);if(!k){o.innerHTML='<span style="color:var(--danger-color); font-weight:bold;">❌ Barcode tidak ditemukan di Area Transit.</span>',a(!1);return}S=r,B=k.material;let h="Tidak diletakkan di Baris Spesifik";if(k.blockId&&k.rowId){const d=PMCStore.getBlockLayout().find(x=>x.id===k.blockId);if(d){const x=d.rows.find(E=>E.id===k.rowId);x&&(h=`Blok ${d.blockCode}.${x.rowNumber}`)}}o.innerHTML=`
        <div style="display:flex; justify-content:space-between; margin-bottom: 8px;">
          <span style="color:var(--text-secondary);">Material</span>
          <span style="font-weight:700; color:var(--text-primary);">${B}</span>
        </div>
        <div style="display:flex; justify-content:space-between; margin-bottom: 8px;">
          <span style="color:var(--text-secondary);">Lokasi Saat Ini</span>
          <span style="font-weight:700; color:var(--accent-color);">${h}</span>
        </div>
        <div style="display:flex; justify-content:space-between;">
          <span style="color:var(--text-secondary);">Status Ketersediaan</span>
          <span style="font-weight:600; color:var(--success-color);">Tersedia untuk Dipindah</span>
        </div>
      `,l(k)}function l(r){c.disabled=!1,s.disabled=!1,c.innerHTML='<option value="" style="color:#fff; background:#1a1a2e;">-- Pilih Tujuan --</option>';const k=PMCStore.transitInfoCache;!k||!k.blocks||k.blocks.forEach(h=>{h.rows&&h.rows.forEach(p=>{if(p.id===r.rowId||p.id===r.blockRowId)return;const d=p.qty||0;if(d>=p.maxPallets||!p.isFlexible&&p.material&&p.material!==B&&d>0)return;const x=document.createElement("option");x.value=p.id,x.style.background="#1a1a2e",x.style.color="#fff";const E=p.isFlexible?" [SLOW]":"",b=p.material&&p.material!=="MIXED STOCK"?` (${p.material})`:p.isFlexible&&d>0?" (Mixed)":" (Kosong)";x.textContent=`${h.blockCode}.${p.rowNumber}${E}${b} - Sisa ${p.maxPallets-d} Slot`,c.appendChild(x)})})}function a(r=!0){r&&(o.innerHTML='<span style="color:var(--text-secondary);">Silakan scan barcode untuk melihat lokasi saat ini...</span>'),S="",B="",c.innerHTML='<option value="">-- Menunggu Scan Barcode --</option>',c.disabled=!0,s.disabled=!0}}return{render:T}})();window.TransitRelocationPage=ht;const ft=(()=>{function e(){if(window.location.hash!=="#/transit/verify-reject")return;ChartWrapper.destroyAll();const T=document.getElementById("page-content");T.innerHTML="";const P=document.createElement("div");P.className="page-enter";const I=document.createElement("div");I.className="page-header",I.innerHTML=`
      <div>
        <h2 class="page-title">Verifikasi Rijek Produksi</h2>
        <p class="page-subtitle">Pilih dan verifikasi komponen/material rijek dari Line Produksi. Stok akan otomatis terpotong saat persetujuan.</p>
      </div>
      <div>
        <button id="btn-refresh-rejects" class="btn btn-secondary">Segarkan Data</button>
      </div>
    `,P.appendChild(I);const y=document.createElement("div");y.className="card",y.innerHTML=`
      <div id="reject-verify-table" style="overflow-x:auto;">
        <div style="text-align:center; padding:var(--sp-8); color:var(--text-muted);">Memuat rijek terbaru...</div>
      </div>
    `,P.appendChild(y),T.appendChild(P),document.getElementById("btn-refresh-rejects").addEventListener("click",S),S(),TopbarComponent.render("/transit/verify-reject")}async function S(){const T=document.getElementById("reject-verify-table");if(!T)return;const I=(await PMCStore.getLineRejects("")).filter(c=>c.status==="pending");if(I.length===0){T.innerHTML=`
        <div style="text-align:center; padding:var(--sp-8); border:2px dashed var(--border-color); border-radius:var(--radius-lg); margin-top:var(--sp-4);">
          <div style="font-size:3rem; margin-bottom:var(--sp-2);">🎉</div>
          <h3 style="color:var(--text-primary); margin-bottom:var(--sp-1);">Semua Rijek Terselesaikan</h3>
          <p style="color:var(--text-muted);">Tidak ada pengajuan rijek dari pihak Line Produksi yang menunggu verifikasi saat ini.</p>
        </div>
      `;return}let y=`
      <table class="data-table">
        <thead>
          <tr>
            <th>Waktu & Line</th>
            <th>Material Rijek</th>
            <th>Alasan</th>
            <th>Qty (PCS) diajukan</th>
            <th>Qty Aktual (Bisa Diedit)</th>
            <th>Aksi Verifikasi</th>
          </tr>
        </thead>
        <tbody>
    `;I.forEach(c=>{const s=c.time?c.time.substring(11,19):"?";y+=`
        <tr>
          <td>
            <div style="font-weight:700;">Line ${c.line}</div>
            <div style="font-size:var(--fs-xs);color:var(--text-muted);">${s}</div>
          </td>
          <td style="font-weight:600; font-size:var(--fs-sm); max-width: 250px;">
            ${c.materialName}
          </td>
          <td><span class="badge" style="background:rgba(236,72,153,0.12);color:#ec4899;">${c.reason}</span></td>
          <td style="font-weight:700; color:var(--text-primary); font-size:1.1rem;">${PMCStore.formatNumber(c.pcs)}</td>
          <td>
            <input type="number" id="edit-pcs-${c.id}" class="form-input" style="width:100px; padding:6px; font-weight:700; text-align:center;" value="${c.pcs}" min="0" step="1">
          </td>
          <td>
             <div style="display:flex; gap:8px;">
               <button class="btn btn-primary btn-accept" data-id="${c.id}" style="padding:6px 12px; background:var(--success-color); border:none; color:#ffffff; font-weight:800;">✔️ Setujui</button>
               <button class="btn btn-secondary btn-reject" data-id="${c.id}" style="padding:6px 12px; background:transparent; border:1px solid var(--danger-color); color:var(--danger-color);">❌ Tolak</button>
             </div>
          </td>
        </tr>
      `}),y+="</tbody></table>",T.innerHTML=y,document.querySelectorAll(".btn-accept").forEach(c=>{c.addEventListener("click",async s=>{const o=s.currentTarget.getAttribute("data-id"),n=document.getElementById("edit-pcs-"+o).value,l=parseFloat(n);if(isNaN(l)||l<=0){ToastComponent.show("Masukkan jumlah PCS aktual yang valid (>0)","warning");return}s.currentTarget.disabled=!0,s.currentTarget.innerHTML="Hapus...",await B(o,"accept",l)})}),document.querySelectorAll(".btn-reject").forEach(c=>{c.addEventListener("click",async s=>{const o=s.currentTarget.getAttribute("data-id");confirm("Tolak pengajuan rijek ini? Tim Line harus menginput ulang.")&&(s.currentTarget.disabled=!0,await B(o,"reject"))})})}async function B(T,P,I=0){const y=await PMCStore.verifyLineReject(T,P,I);y.success?(ToastComponent.show(y.message,"success"),S()):(ToastComponent.show(`Gagal: ${y.message}`,"danger"),S())}return{render:e}})();window.TransitRejectVerifyPage=ft;const bt=(()=>{const e=`http://${window.location.hostname}:3000/api`;let S=[],B=[];async function T(){try{const o=await fetch(`${e}/master/material-receh`);o.ok&&(S=await o.json()),!PMCStore.bomData||PMCStore.bomData.length===0?PMCStore.loadMasterDataFromAPI():P(""),y(),c(),s()}catch(o){console.error("Failed to load material receh:",o)}}function P(o=""){const n=new Set;(PMCStore.bomData||[]).forEach(l=>{(!o||l.skuId===o)&&(l.components||[]).forEach(a=>n.add(a.name))}),B=Array.from(n).sort()}window.PMCStore&&typeof window.PMCStore.on=="function"&&(window.PMCStore.on("bomChanged",()=>{if(window.location.hash==="#/transit/master-receh"){const o=document.getElementById("receh-sku-select");P(o?o.value:""),c(),s()}}),window.PMCStore.on("skuChanged",()=>{window.location.hash==="#/transit/master-receh"&&c()}));function I(){if(window.location.hash!=="#/transit/master-receh")return;ChartWrapper.destroyAll();const o=document.getElementById("page-content");o.innerHTML="";const n=document.createElement("div");n.className="page-enter";const l=document.createElement("div");l.className="page-header",l.innerHTML=`
      <div>
        <h2 class="page-title">Master Material Receh (Parsial)</h2>
        <p class="page-subtitle">Daftar material stok Transit yang DIISINKAN ditarik secara parsial (recehan) ke Line Produksi.</p>
      </div>
    `,n.appendChild(l);const a=document.createElement("div");a.style.display="grid",a.style.gridTemplateColumns="1fr 2fr",a.style.gap="var(--sp-6)",a.style.alignItems="start";const r=document.createElement("div");r.className="card",r.innerHTML=`
      <h3 style="margin-bottom:var(--sp-3);">Tambah Material Receh</h3>
      <div class="form-group" style="margin-bottom:var(--sp-2);">
        <label class="form-label">Pilih SKU (Opsional)</label>
        <select id="receh-sku-select" class="form-input"></select>
      </div>
      <div class="form-group">
        <label class="form-label">Pilih Material</label>
        <select id="receh-select" class="form-input"></select>
      </div>
      <button id="btn-add-receh" class="btn btn-primary" style="width:100%; margin-top:var(--sp-2);">Simpan ke Daftar</button>

      <div class="alert alert-info" style="margin-top:var(--sp-5);">
        <h4 style="margin-bottom:var(--sp-2);">Info</h4>
        <p style="font-size:0.85rem;">Hanya material yang didaftarkan di sini yang dapat diambil secara "receh" (jumlah tidak penuh per pallet) dari Transit ke Line Produksi.</p>
      </div>
    `,a.appendChild(r);const k=document.createElement("div");k.className="card",k.innerHTML=`
      <h3 style="margin-bottom:var(--sp-3);">Daftar Material Tersimpan</h3>
      <div id="receh-table-container">Menunggu data...</div>
    `,a.appendChild(k),n.appendChild(a),o.appendChild(n),setTimeout(()=>{document.getElementById("receh-sku-select").addEventListener("change",h=>{P(h.target.value),s()}),document.getElementById("btn-add-receh").addEventListener("click",async()=>{const h=document.getElementById("receh-select").value;if(!h)return ToastComponent.show("Pilih material","warning");try{const d=await(await fetch(`${e}/master/material-receh`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({materialName:h})})).json();ToastComponent.show(d.message,d.success?"success":"danger"),d.success&&(await T(),PMCStore.loadMaterialRecehFromAPI())}catch{ToastComponent.show("Gagal menyimpan","danger")}})},0),T(),TopbarComponent.render("/transit/master-receh")}function y(){const o=document.getElementById("receh-table-container");if(!o)return;if(S.length===0){o.innerHTML='<div class="empty-state">Belum ada material yang didaftarkan.</div>';return}let n=`
      <table class="data-table">
        <thead>
          <tr>
            <th>Material Name</th>
            <th>Di Input Pada</th>
            <th width="100">Aksi</th>
          </tr>
        </thead>
        <tbody>
    `;S.forEach(l=>{const a=l.createdAt?new Date(l.createdAt).toLocaleString("id-ID"):"-";n+=`
        <tr>
          <td><strong>${l.materialName}</strong></td>
          <td>${a}</td>
          <td>
            <button class="btn btn-sm btn-danger btn-delete-receh" data-mat="${l.materialName}">Hapus</button>
          </td>
        </tr>
      `}),n+="</tbody></table>",o.innerHTML=n,o.querySelectorAll(".btn-delete-receh").forEach(l=>{l.addEventListener("click",async a=>{const r=a.target.getAttribute("data-mat");if(confirm(`Hapus ${r} dari daftar Material Receh?`))try{const h=await(await fetch(`${e}/master/material-receh/${encodeURIComponent(r)}`,{method:"DELETE"})).json();ToastComponent.show(h.message,h.success?"success":"danger"),h.success&&(await T(),PMCStore.loadMaterialRecehFromAPI())}catch{ToastComponent.show("Gagal menghapus","danger")}})})}function c(){const o=document.getElementById("receh-sku-select");if(!o)return;const n=new Set((PMCStore.bomData||[]).map(r=>r.skuId));let l='<option value="">-- Tampilkan Semua SKU --</option>';(PMCStore.skuList||[]).filter(r=>n.has(r.id)).forEach(r=>{l+=`<option value="${r.id}">${r.code} - ${r.name}</option>`});const a=o.value;o.innerHTML=l,a&&(o.value=a)}function s(){const o=document.getElementById("receh-select");if(!o){console.error("Select not found");return}const n=new Set(S.map(a=>a.materialName)),l=B.filter(a=>!n.has(a));if(l.length===0&&B.length===0){o.innerHTML='<option value="">-- Master BOM Kosong/Belum Terload --</option>';return}o.innerHTML='<option value="">-- Pilih Material BOM --</option>'+l.map(a=>`<option value="${a}">${a}</option>`).join("")}return{render:I}})();window.MasterRecehPage=bt;const yt=(()=>{let e=[],S=null,B=null,T="";function P(){if(window.location.hash!=="#/produksi/inbound")return;ChartWrapper.destroyAll();const o=document.getElementById("page-content");o.innerHTML="";const n=document.createElement("div");n.className="page-enter";const l=document.createElement("div");l.className="page-header",l.innerHTML=`
      <div>
        <h2 class="page-title">Penarikan ke Line (Inbound Produksi)</h2>
        <p class="page-subtitle">Scan barcode dari area transit untuk dimasukkan ke line produksi</p>
      </div>
    `,n.appendChild(l);const a=document.createElement("div");a.style.marginBottom="var(--sp-6)",n.appendChild(a),c(a);const r=document.createElement("div");r.style.marginBottom="var(--sp-6)",n.appendChild(r),s(r);const k=document.createElement("div");k.style.display="grid",k.style.gridTemplateColumns="300px 1fr",k.style.gap="var(--sp-6)",k.style.alignItems="start";const h=document.createElement("div");h.className="card";const p=`<div id="line-warning" class="alert alert-warning" style="margin-bottom:var(--sp-3);display:${T?"none":"block"};">⚠️ Pilih Line Produksi terlebih dahulu sebelum melakukan scan!</div>`,d=new Set;PMCStore.getLinePerSku().forEach(J=>{J.line&&d.add(J.line)});const E=[...d].sort();let b='<option value="">-- Pilih Line Produksi --</option>';E.forEach(J=>{b+=`<option value="${J}" ${T===J?"selected":""}>${J}</option>`}),h.innerHTML=`
      ${p}
      <div class="form-group" style="margin-bottom:var(--sp-4);">
        <label class="form-label" style="font-weight:700;color:var(--primary-color);">Line Produksi</label>
        <select id="line-selector" class="form-input" style="font-size:1.1rem;font-weight:bold;">
          ${b}
        </select>
      </div>

      <h3 style="margin-bottom:var(--sp-3);display:flex;align-items:center;gap:8px;border-top:1px solid var(--border-color);padding-top:var(--sp-3);">
        <span></span> Scan Barcode
      </h3>
      <div style="background:#000;border-radius:var(--radius-md);height:180px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;margin-bottom:var(--sp-4);">
        <div style="width:80%;height:2px;background:rgba(255,50,50,0.8);box-shadow:0 0 10px red;position:absolute;top:50%;transform:translateY(-50%);animation:scanline 2s infinite alternate;"></div>
        <div style="color:rgba(255,255,255,0.3);font-size:3rem;">[|||]</div>
      </div>
      <style>
        @keyframes scanline {
          0% { top: 20%; }
          100% { top: 80%; }
        }
      </style>
    `;const v=document.createElement("div");v.className="form-group";const m=document.createElement("label");m.className="form-label",m.textContent="No Barcode (Scan)";const f=document.createElement("input");f.type="text",f.className="form-input",f.placeholder="Scan barcode dari transit...",f.autocomplete="off",f.disabled=!T,f.style.flex="1";const i=CameraScanner.createScanButton(f),t=document.createElement("div");t.style.cssText="display:flex; gap:8px; align-items:stretch;",t.appendChild(f),t.appendChild(i);const w=document.createElement("label");w.className="form-label",w.style.marginTop="var(--sp-3)",w.textContent="Nama Material",S=document.createElement("input"),S.type="text",S.className="form-input",S.placeholder="Otomatis terisi...",S.autocomplete="off",S.readOnly=!0,S.style.backgroundColor="var(--bg-secondary)";const C=document.createElement("label");C.className="form-label",C.style.marginTop="var(--sp-3)",C.textContent="Nama Supplier",B=document.createElement("input"),B.type="text",B.className="form-input",B.placeholder="Otomatis terisi...",B.autocomplete="off",B.readOnly=!0,B.style.backgroundColor="var(--bg-secondary)";const g=document.createElement("label");g.className="form-label",g.style.marginTop="var(--sp-3)",g.style.fontWeight="800",g.style.color="var(--primary-color)",g.textContent="Validasi Mapping Line";const L=document.createElement("div");L.className="form-input",L.style.backgroundColor="rgba(108, 92, 231, 0.05)",L.style.border="1px dashed rgba(108, 92, 231, 0.3)",L.style.display="flex",L.style.alignItems="center",L.style.minHeight="60px",L.style.height="auto",L.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan barcode...</span>';const H=document.createElement("label");H.className="form-label",H.style.marginTop="var(--sp-3)",H.textContent="Qty Aktual (Pcs / Roll)";const A=document.createElement("input");A.type="number",A.className="form-input",A.placeholder="Misal: 500",A.min="1",A.disabled=!T;const M=document.createElement("button");M.className="btn btn-primary",M.style.width="100%",M.style.marginTop="var(--sp-4)",M.textContent="Proses Penarikan ke Line",M.disabled=!T,setTimeout(()=>{const J=document.getElementById("line-selector");J&&J.addEventListener("change",W=>{T=W.target.value,P()})},0),f.addEventListener("input",J=>{if(!T)return;const W=J.target.value.trim();if(W.length>=5){const G=PMCStore.transitInventory.find(K=>K.barcode===W);if(G){const K=G.material;S.value=K;const Q=G.supplier||"";Q==="-"||!Q?B.value=PMCStore.getSupplierForMaterial(K)||"-":B.value=Q;const ee=PMCStore.materialRecehList&&PMCStore.materialRecehList.includes(K),U=G.pcs?parseFloat(G.pcs):G.palletsAvailable*(PMCStore.getPalletQty?PMCStore.getPalletQty(K):1);ee?(A.value="",A.placeholder=`Maks: ${U} Pcs`,A.disabled=!1):(A.value=U,A.disabled=!0);let X=!1,_=new Set;const Z=PMCStore.getBlockLayout();if(G.blockId&&G.rowId){const te=Z.find(u=>u.id===G.blockId);if(te&&te.rows){const u=te.rows.find($=>$.id===G.rowId);u&&u.lines&&Array.isArray(u.lines)&&(u.lines.forEach($=>_.add($)),u.lines.includes(T)&&(X=!0))}}else for(const te of Z)if(te.rows)for(const u of te.rows)u.material===K&&u.lines&&Array.isArray(u.lines)&&(u.lines.forEach($=>_.add($)),u.lines.includes(T)&&(X=!0));if(X)L.innerHTML=`<span class="badge badge-success" style="padding:var(--sp-2);font-weight:700;">✅ Sesuai dengan Line ${T}</span>`,M.disabled=!1;else{const te=[..._].sort().join(", "),u=G.blockId&&G.rowId?`di Blok ${G.blockId} Baris ${G.rowId}`:"secara global";L.innerHTML=`<span class="badge badge-danger" style="padding:var(--sp-2);font-weight:700;white-space:pre-wrap;">❌ Barang tidak sesuai dengan Line ${T}.
Lokasi barcode ${u} dialokasikan ke Line [${te||"Tidak ada"}].</span>`,M.disabled=!0}}else PMCStore.lineBarcodes.some(Q=>Q.barcode===W)?L.innerHTML='<span class="badge badge-warning">⚠️ Barcode sudah berada di area produksi line</span>':L.innerHTML='<span class="badge badge-danger">❌ Barcode tidak ditemukan di stok Transit</span>',S.value="",B.value="",A.value="",M.disabled=!0}else S.value="",B.value="",A.value="",A.disabled===!0&&T&&(A.disabled=!1),L.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan barcode...</span>',M.disabled=!T});const O=async()=>{if(!T){ToastComponent.show("Pilih Line Produksi terlebih dahulu!","warning");return}const J=f.value.trim(),W=S.value.trim(),G=parseFloat(A.value)||0,K=PMCStore.materialRecehList&&PMCStore.materialRecehList.includes(W);if(J&&W&&G>0){if(M.disabled)return;M.disabled=!0,M.textContent="Memproses...",await I(W,G,J,K),f.value="",S.value="",B.value="",A.value="",A.disabled===!0&&(A.disabled=!1),L.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan barcode...</span>',f.focus(),M.disabled=!1,M.textContent="Proses Penarikan ke Line"}else ToastComponent.show("Mohon lengkapi Barcode dan pastikan Qty > 0","warning")};f.addEventListener("keydown",J=>{J.key==="Enter"&&A.focus()}),A.addEventListener("keydown",J=>{J.key==="Enter"&&O()}),M.addEventListener("click",O),v.appendChild(m),v.appendChild(t),v.appendChild(w),v.appendChild(S),v.appendChild(C),v.appendChild(B),v.appendChild(g),v.appendChild(L),v.appendChild(H),v.appendChild(A),v.appendChild(M),h.appendChild(v),k.appendChild(h);const j=document.createElement("div");j.className="card",j.style.minHeight="650px",j.style.display="flex",j.style.flexDirection="column",j.innerHTML='<h3 style="margin-bottom:var(--sp-3);padding-bottom:var(--sp-2);border-bottom:1px solid var(--border-color);">📜 Log Penarikan (Transit ➔ Line)</h3>';const R=document.createElement("div");R.id="scan-logs-container",R.style.flex="1",R.style.display="flex",R.style.flexDirection="column",R.style.gap="var(--sp-2)",R.style.overflowY="auto",R.style.maxHeight="550px",j.appendChild(R),k.appendChild(j),n.appendChild(k),o.appendChild(n),y(),T&&setTimeout(()=>{f&&f.focus()},100),PMCStore.off("outboundPendingChanged",P),PMCStore.on("outboundPendingChanged",P),TopbarComponent.render("/produksi/inbound")}async function I(o,n,l,a=!1){const r=new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),k=B.value.trim()||"-";let h;a?h=await PMCStore.receivePartialToLine(T,o,l,n):h=await PMCStore.receiveToLine(T,o,l,n);const p=a?' <span class="badge badge-warning">Recehan</span>':"";e.unshift({time:r,barcode:l,material:o,supplier:k,success:h.success,message:h.success?`Berhasil ditarik ke Line ${T} (${n} Pcs)${p}`:h.message}),e.length>50&&e.pop(),h.success?ToastComponent.show("Berhasil ditarik ke line!","success"):ToastComponent.show("Gagal: "+h.message,"danger"),y()}function y(){const o=document.getElementById("scan-logs-container");if(o){if(e.length===0){o.innerHTML='<div style="text-align:center;color:var(--text-muted);padding:var(--sp-4);font-size:var(--fs-sm);">Belum ada aktivitas penarikan pada sesi ini.</div>';return}o.innerHTML=e.map(n=>`
      <div style="background:var(--bg-secondary);padding:var(--sp-2) var(--sp-3);border-left:4px solid ${n.success?"var(--success-color)":"var(--danger-color)"};border-radius:var(--radius-sm);display:flex;flex-direction:column;gap:4px;">
        <div style="display:flex;justify-content:space-between;font-size:var(--fs-xs);color:var(--text-muted);">
          <span>⏱ ${n.time}</span>
          <span style="font-weight:600;color:${n.success?"var(--success-color)":"var(--danger-color)"}">${n.success?"✅ DITERIMA":"❌ DITOLAK"}</span>
        </div>
        <div style="font-weight:600;font-size:var(--fs-sm);">${n.barcode} - ${n.material}</div>
        <div style="font-size:var(--fs-xs);color:var(--text-secondary);display:flex;justify-content:space-between;align-items:center;">
          <span>Supplier: <strong>${n.supplier}</strong></span>
        </div>
        <div style="font-size:var(--fs-xs);color:var(--text-secondary);">${n.message}</div>
      </div>
    `).join("")}}function c(o){const n=PMCStore.transitOutboundPending.filter(a=>a.destination==="3F1");if(n.length===0){o.innerHTML="";return}let l=`
      <div class="card" style="border: 2px solid var(--primary-color); background: rgba(108, 92, 231, 0.05); margin-bottom: var(--sp-4);">
        <h3 style="margin-bottom:var(--sp-3);display:flex;align-items:center;gap:8px;color:var(--primary-color);">
          Terdapat ${n.length} Antrean Penerimaan dari Area Transit (Outbound ke 3F1)
        </h3>
        <table class="data-table">
          <thead>
            <tr>
              <th>Waktu Pengiriman</th>
              <th>Target Line</th>
              <th>Barcode</th>
              <th>Material</th>
              <th>Supplier</th>
              <th>Qty (Pcs)</th>
              <th style="width: 200px; text-align: center;">Aksi Penerimaan</th>
            </tr>
          </thead>
          <tbody>
    `;n.forEach(a=>{l+=`
        <tr>
          <td>${a.date} ${a.time}</td>
          <td><span class="badge badge-accent">${a.targetLine||"A"}</span></td>
          <td><strong>${a.barcode}</strong></td>
          <td>${a.material}</td>
          <td><span style="font-size:0.85rem; color:var(--text-secondary);">${a.supplier||"-"}</span></td>
          <td>${a.pcs}</td>
          <td style="text-align: center; display: flex; gap: 8px; justify-content: center;">
            <button class="btn btn-primary btn-sm accept-btn" data-id="${a.id}" style="padding: 4px 8px; font-size: 0.8rem;">Terima Barang</button>
            <button class="btn btn-danger btn-sm reject-btn" data-id="${a.id}" style="padding: 4px 8px; font-size: 0.8rem;">Tolak</button>
          </td>
        </tr>
      `}),l+=`
          </tbody>
        </table>
      </div>
    `,o.innerHTML=l,o.querySelectorAll(".accept-btn").forEach(a=>{a.addEventListener("click",async r=>{const k=r.target.getAttribute("data-id");if(confirm("Konfirmasi penerimaan barang ke Line Produksi?")){const h=await PMCStore.verifyTransitOutbound(k,"accept");ToastComponent.show(h.message,h.success?"success":"danger"),P()}})}),o.querySelectorAll(".reject-btn").forEach(a=>{a.addEventListener("click",async r=>{const k=r.target.getAttribute("data-id");if(confirm("Tolak barang ini dan kembalikan truk ke Transit?")){const h=await PMCStore.verifyTransitOutbound(k,"reject");ToastComponent.show(h.message,h.success?"success":"danger"),P()}})})}function s(o){const n=PMCStore.transitInventory.filter(l=>l.reference&&l.reference.startsWith("SPB Manual:"));if(n.length===0){o.innerHTML="";return}o.innerHTML=`
      <div class="card" style="border: 2px solid var(--accent-color); background: rgba(108, 92, 231, 0.05);">
        <h3 style="margin-bottom:var(--sp-3);display:flex;align-items:center;gap:8px;color:var(--accent-color);">
          Material SPB Manual di Transit (Siap Ditarik ke Line)
        </h3>
        <p style="font-size:var(--fs-xs); color:var(--text-secondary); margin-bottom:var(--sp-3);">
          Berikut adalah material tambahan dari SPB Manual yang sudah disiapkan oleh Gudang. Scan barcode di bawah untuk memasukkannya ke line produksi.
        </p>
        <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: var(--sp-3);">
          ${n.map(l=>`
            <div style="background:var(--bg-secondary); padding:12px; border-radius:var(--radius-md); border-left:4px solid var(--accent-color); display:flex; justify-content:space-between; align-items:center;">
              <div>
                <div style="font-weight:700; font-size:1rem;">${l.material}</div>
                <div style="font-family:monospace; color:var(--accent-light); font-size:0.9rem;">🏷️ ${l.barcode}</div>
                <div style="font-size:var(--fs-xs); color:var(--text-muted);">${l.reference}</div>
              </div>
              <div style="text-align:right;">
                <div style="font-weight:bold; color:var(--text-main);">${l.qty} Pcs</div>
                <div style="font-size:10px; color:var(--text-muted);">📍 B${l.blockId}.${l.rowId}</div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `}return{render:P}})();window.ProduksiInboundPage=yt;const vt=(()=>{let e=[],S="",B="",T="utuh",P=[],I=[{kg:"",sachet:""}],y=[{pcs:""}],c=!0,s=!1;async function o(){try{const a=await PMCStore.safeFetch(`${PMCStore.API_BASE}/master/kamus-opname`);a.ok&&(P=await a.json())}catch(a){console.warn("Gagal memuat kamus opname",a)}}function n(){if(window.location.hash!=="#/produksi/outbound")return;P.length===0&&o(),ChartWrapper.destroyAll();const a=document.getElementById("page-content");a.innerHTML="";const r=document.createElement("div");r.className="page-enter";const k=document.createElement("div");k.className="page-header",k.innerHTML=`
      <div>
        <h2 class="page-title">Retur ke Transit (Outbound Produksi)</h2>
        <p class="page-subtitle">Kembalikan material dari line produksi ke area transit. Pilih Line & Material terlebih dahulu.</p>
      </div>
    `,r.appendChild(k);const h=PMCStore.pendingReturns||[];if(h.length>0){const _=document.createElement("div");_.style.cssText="background:rgba(245,158,11,0.12); border:1px solid rgba(245,158,11,0.3); border-radius:var(--radius-md); padding:var(--sp-3) var(--sp-4); margin-bottom:var(--sp-4); display:flex; align-items:center; gap:12px;",_.innerHTML=`
        <span style="font-size:1.5rem;"></span>
        <div>
          <strong style="color:#f59e0b;">${h.length} retur menunggu verifikasi Transit</strong>
          <div style="font-size:var(--fs-xs); color:var(--text-secondary); margin-top:2px;">Pihak transit perlu menerima barang ini di menu Inbound agar status berubah menjadi "Berhasil"</div>
        </div>
      `,r.appendChild(_)}const p=document.createElement("div");p.style.display="grid",p.style.gridTemplateColumns="1.3fr 1fr",p.style.gap="var(--sp-6)",p.style.alignItems="start";const d=document.createElement("div");d.className="card",d.innerHTML=`
      <h3 style="margin-bottom:var(--sp-3);display:flex;align-items:center;gap:8px;">
        <span></span> Form Retur Material
      </h3>
    `;const x=document.createElement("div");x.className="form-group";const E=document.createElement("label");E.className="form-label",E.textContent="1. Pilih Line Produksi";const b=document.createElement("select");b.className="form-input",b.style.color="#fff",b.style.background="rgba(0,0,0,0.2)";const v=new Set;(PMCStore.linePerSku||[]).forEach(_=>{_&&_.line&&v.add(_.line)}),(PMCStore.schedules||[]).forEach(_=>{_&&_.line&&v.add(_.line)}),(PMCStore.getBlockLayout()||[]).forEach(_=>{(_.rows||[]).forEach(Z=>{Z.assignedLines&&Array.isArray(Z.assignedLines)?Z.assignedLines.forEach(te=>v.add(te)):Z.lines&&Array.isArray(Z.lines)&&Z.lines.forEach(te=>v.add(te))})}),(PMCStore.lineBarcodes||[]).forEach(_=>{_&&_.line&&v.add(_.line)}),Object.keys(PMCStore.lineStock||{}).forEach(_=>v.add(_));const m=[...v].sort();b.innerHTML='<option value="" style="color:#fff;background:#1a1a2e;">-- Pilih Line --</option>'+m.map(_=>`<option value="${_}" style="background:#1a1a2e;color:#fff;">Line ${_}</option>`).join("");const f=document.createElement("label");f.className="form-label",f.style.marginTop="var(--sp-3)",f.textContent="2. Pilih Material";const i=document.createElement("select");i.className="form-input",i.style.color="#fff",i.style.background="rgba(0,0,0,0.2)",i.innerHTML='<option value="" style="color:#fff;background:#1a1a2e;">-- Pilih Line dulu --</option>',i.disabled=!0;const t=document.createElement("label");t.className="form-label",t.style.marginTop="var(--sp-3)",t.textContent="3. Kondisi Material";const w=document.createElement("div");w.style.cssText="display:flex; gap:8px; margin-bottom:4px;";const C=document.createElement("button");C.type="button",C.textContent="✅ Utuh (Ada Barcode)",C.style.cssText="flex:1; padding:10px; border-radius:var(--radius-md); font-weight:700; font-size:var(--fs-sm); cursor:pointer; transition:all 0.2s; border:2px solid var(--success); background:rgba(0,224,163,0.15); color:var(--success);";const g=document.createElement("button");g.type="button",g.textContent="⚠️ Sisa (Tanpa Barcode)",g.style.cssText="flex:1; padding:10px; border-radius:var(--radius-md); font-weight:700; font-size:var(--fs-sm); cursor:pointer; transition:all 0.2s; border:2px solid transparent; background:rgba(245,158,11,0.05); color:var(--text-muted);",w.appendChild(C),w.appendChild(g);const L=document.createElement("div");L.id="dynamic-form-container",L.style.marginTop="var(--sp-4)";const H=document.createElement("label");H.className="form-label",H.style.marginTop="var(--sp-3)",H.innerHTML='Tujuan Blok Transit <span style="color:var(--text-muted);font-size:10px;">(opsional)</span>';const A=document.createElement("select");A.className="form-input",A.id="outbound-target-select",A.style.color="#fff",A.style.background="rgba(0,0,0,0.2)",A.innerHTML='<option value="" style="color:#fff;background:#1a1a2e;">-- Otomatis (Blok Sesuai Material) --</option>',A.disabled=!0;const M=document.createElement("button");M.className="btn btn-primary",M.id="outbound-submit-btn",M.style.cssText="width:100%; padding:14px; font-size:1.05rem; margin-top:var(--sp-4); font-weight:bold; background:linear-gradient(45deg, #f59e0b, #ef4444); border:none; box-shadow:0 4px 15px rgba(245,158,11,0.3); color:#fff;",M.textContent="📤 Proses Retur ke Transit",M.disabled=!0;function O(_){T=_,I=[{kg:"",sachet:""}],y=[{pcs:""}],c=!0,s=!1,_==="utuh"?(C.style.border="2px solid var(--success)",C.style.background="rgba(0,224,163,0.15)",C.style.color="var(--success)",g.style.border="2px solid transparent",g.style.background="rgba(245,158,11,0.05)",g.style.color="var(--text-muted)"):(g.style.border="2px solid var(--warning)",g.style.background="rgba(245,158,11,0.15)",g.style.color="var(--warning)",C.style.border="2px solid transparent",C.style.background="rgba(0,224,163,0.05)",C.style.color="var(--text-muted)"),R()}C.addEventListener("click",()=>O("utuh")),g.addEventListener("click",()=>O("sisa")),b.addEventListener("change",_=>{if(S=_.target.value,B="",M.disabled=!0,A.disabled=!0,A.innerHTML='<option value="" style="color:#fff;background:#1a1a2e;">-- Otomatis --</option>',!S){i.innerHTML='<option value="" style="color:#fff;background:#1a1a2e;">-- Pilih Line dulu --</option>',i.disabled=!0,L.innerHTML="";return}const Z=PMCStore.lineStock[S]||{},te=Object.keys(Z).sort();i.disabled=!1,i.innerHTML='<option value="" style="color:#fff;background:#1a1a2e;">-- Pilih Material --</option>'+te.map(u=>{const $=parseFloat(Z[u].pcs||0);return`<option value="${u}" style="background:#1a1a2e;color:#fff;">${u} (${PMCStore.formatNumber($)} pcs)</option>`}).join(""),L.innerHTML=""}),i.addEventListener("change",_=>{if(B=_.target.value,!B){L.innerHTML="",M.disabled=!0,A.disabled=!0;return}j(B),R()});function j(_){A.innerHTML='<option value="" style="color:#fff;background:#1a1a2e;">-- Otomatis (Blok Sesuai Material) --</option>',A.disabled=!1;const Z=PMCStore.transitInfoCache;!Z||!Z.blocks||Z.blocks.forEach(te=>{te.rows&&te.rows.forEach(u=>{const $=u.qty||0;if($>=u.maxPallets)return;const D=u.material===_||!u.material||$===0,N=u.isFlexible;if(!D&&!N||!N&&u.material&&u.material!==_&&$>0)return;const F=N?" [SLOW]":"",z=u.material&&u.material!=="MIXED STOCK"?` (${u.material})`:N&&$>0?" (Mixed)":"",q=u.maxPallets-$,Y=document.createElement("option");Y.value=u.id,Y.style.background="#1a1a2e",Y.style.color="#fff",Y.textContent=`${te.blockCode}.${u.rowNumber}${F}${z} - Sisa ${q} Slot`,A.appendChild(Y)})})}function R(){if(!B||!S){L.innerHTML="";return}T==="utuh"?J():W()}function J(){L.innerHTML=`
        <div style="border:1px solid rgba(0,224,163,0.2); border-radius:var(--radius-md); padding:var(--sp-4); background:rgba(0,224,163,0.03);">
          <h4 style="margin-bottom:var(--sp-3); color:var(--success); display:flex; align-items:center; gap:8px; font-size:0.95rem;">
            Scan Barcode Palet Utuh
          </h4>
          <div style="background:#000;border-radius:var(--radius-md);height:80px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;margin-bottom:var(--sp-3);">
            <div style="width:80%;height:2px;background:rgba(255,50,50,0.8);box-shadow:0 0 10px red;position:absolute;top:50%;transform:translateY(-50%);animation:scanline 2s infinite alternate;"></div>
            <div style="color:rgba(255,255,255,0.3);font-size:2rem;">[|||]</div>
          </div>
          <style>
            @keyframes scanline { 0% { top: 20%; } 100% { top: 80%; } }
          </style>
          <div class="form-group" style="margin-bottom:var(--sp-3);">
            <label class="form-label">No Barcode (Scan)</label>
            <input type="text" id="utuh-barcode" class="form-input" placeholder="Scan barcode dari line..." autocomplete="off" style="color:#fff;" />
          </div>
          <div class="form-group" style="margin-bottom:var(--sp-3);">
            <label class="form-label">Qty PCS Aktual</label>
            <input type="number" id="utuh-pcs" class="form-input" placeholder="Otomatis terisi..." style="color:#fff; font-weight:700; font-size:1.1rem;" min="1" />
          </div>
          <div id="utuh-validation" class="form-input" style="background:rgba(108,92,231,0.05); border:1px dashed rgba(108,92,231,0.3); min-height:40px; display:flex; align-items:center;">
            <span style="color:var(--text-muted);font-style:italic;">Menunggu scan barcode...</span>
          </div>
        </div>
      `;const _=document.getElementById("utuh-barcode"),Z=document.getElementById("utuh-pcs"),te=document.getElementById("utuh-validation");_.style.flex="1";const u=CameraScanner.createScanButton(_),$=document.createElement("div");$.style.cssText="display:flex; gap:8px; align-items:stretch; width:100%;",_.parentNode.insertBefore($,_),$.appendChild(_),$.appendChild(u),_.addEventListener("input",D=>{const N=D.target.value.trim();if(N.length>=5){const F=PMCStore.lineBarcodes.find(z=>z.barcode===N&&z.line===S&&z.material===B);if(F)Z.value=parseFloat(F.pcs||0),te.innerHTML=`<span class="badge badge-success" style="padding:var(--sp-2);font-weight:700;">✅ Ditemukan: ${F.material} — ${PMCStore.formatNumber(F.pcs)} pcs</span>`,M.disabled=!1;else{const z=PMCStore.lineBarcodes.find(Y=>Y.barcode===N&&Y.line===S);if(z){te.innerHTML=`<span class="badge badge-warning" style="padding:var(--sp-2);font-weight:700;white-space:pre-wrap;">⚠️ Barcode ditemukan di Line ${S}, tapi material-nya ${z.material} (bukan ${B}).</span>`,M.disabled=!0;return}(PMCStore.transitInventory||[]).some(Y=>Y.barcode===N)?te.innerHTML='<span class="badge badge-warning" style="padding:var(--sp-2);font-weight:700;white-space:pre-wrap;">⚠️ Barcode ini ada di Area Transit, bukan di Line.</span>':te.innerHTML=`<span class="badge badge-danger" style="padding:var(--sp-2);font-weight:700;white-space:pre-wrap;">❌ Barcode tidak ditemukan di Line ${S}.</span>`,Z.value="",M.disabled=!0}}else Z.value="",te.innerHTML='<span style="color:var(--text-muted);font-style:italic;">Menunggu scan barcode...</span>',M.disabled=!0}),_.addEventListener("keydown",D=>{D.key==="Enter"&&!M.disabled&&G()}),setTimeout(()=>{_&&_.focus()},100)}function W(){var Y;const _=P.find(V=>V.materialName===B),Z=PMCStore.lineStock[S]||{},te=parseFloat(((Y=Z[B])==null?void 0:Y.pcs)||0);let u="";I.forEach((V,ae)=>{u+=`
          <tr>
            <td style="text-align:center;">${ae+1}</td>
            <td><input type="number" step="any" class="form-input sisa-kg" data-idx="${ae}" value="${V.kg}" placeholder="Contoh: 2.5"></td>
            <td><input type="number" step="any" class="form-input sisa-sachet" data-idx="${ae}" value="${V.sachet}" placeholder="Contoh: 5"></td>
            <td style="text-align:right; font-weight:bold; font-size:1.1em;" class="sisa-hasil" id="sisa-hasil-${ae}">0</td>
            <td style="text-align:center;">
               <button class="btn-icon sm btn-ghost btn-sisa-del" data-idx="${ae}" ${I.length===1?"disabled":""} title="Hapus Baris">✕</button>
            </td>
          </tr>
        `});let $="";y.forEach((V,ae)=>{$+=`
          <tr>
            <td style="text-align:center;">${ae+1}</td>
            <td><input type="number" step="any" class="form-input sisa-utuh-pcs" data-idx="${ae}" value="${V.pcs}" placeholder="Contoh: 50"></td>
            <td style="text-align:center;">
               <button class="btn-icon sm btn-ghost btn-utuh-row-del" data-idx="${ae}" ${y.length===1?"disabled":""} title="Hapus Baris">✕</button>
            </td>
          </tr>
        `}),L.innerHTML=`
        <div style="border:1px solid rgba(245,158,11,0.3); border-radius:var(--radius-md); padding:var(--sp-4); background:rgba(245,158,11,0.03);">
          <h4 style="margin-bottom:var(--sp-3); color:var(--warning); display:flex; align-items:center; gap:8px; font-size:0.95rem;">
            Alat Bantu Perhitungan Fisik Stok (Sisa)
          </h4>
          <div style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:var(--sp-3); padding:var(--sp-2) var(--sp-3); background:rgba(255,255,255,0.03); border-radius:var(--radius-sm); border:1px solid rgba(255,255,255,0.05);">
            <strong>Material:</strong> ${B} &nbsp;|&nbsp; 
            <strong>Stok Line:</strong> ${PMCStore.formatNumber(te)} pcs
          </div>
          <div id="sisa-kamus-info" style="margin-bottom:var(--sp-3); padding:var(--sp-2) var(--sp-3); background:rgba(255,255,255,0.03); border-radius:var(--radius-sm); font-size:0.8rem; color:var(--text-secondary);"></div>

          <div style="margin-bottom:var(--sp-3); display:flex; gap:var(--sp-4); align-items:center; padding:var(--sp-2); background:rgba(255,255,255,0.03); border-radius:var(--radius-sm); width:fit-content;">
            <span style="font-size:0.85rem; color:var(--text-secondary); font-weight:bold;">Mode Hitung:</span>
            <label style="display:flex; align-items:center; gap:var(--sp-2); cursor:pointer;">
              <input type="checkbox" id="cb-sisa-mode" ${c?"checked":""} style="width:18px;height:18px;accent-color:var(--accent);">
              <strong style="color:var(--text-primary); font-size:0.85rem;">Totalan / Konversi Sisa</strong>
            </label>
            <label style="display:flex; align-items:center; gap:var(--sp-2); cursor:pointer;">
              <input type="checkbox" id="cb-utuh-mode" ${s?"checked":""} style="width:18px;height:18px;accent-color:var(--success);">
              <strong style="color:var(--text-primary); font-size:0.85rem;">Totalan Utuh (Pcs)</strong>
            </label>
          </div>

          <!-- TABEL SISA -->
          <div id="sisa-table-wrapper" style="${c?"display:block;":"display:none;"} background:var(--bg-surface); padding:var(--sp-3); border-radius:var(--radius-md); border:1px solid rgba(108,92,231,0.2); margin-bottom:var(--sp-3);">
            <h5 style="margin-bottom:var(--sp-2); border-bottom:1px solid var(--border); padding-bottom:var(--sp-2);">Tabel Sisa</h5>
            <div style="width:100%; overflow-x:auto; margin-bottom:var(--sp-3);">
              <table class="data-table" style="font-size:0.8rem; width:100%; min-width:350px;">
                <thead>
                  <tr>
                    <th style="width:30px; text-align:center;">#</th>
                    <th>Jumlah Berat (kg)</th>
                    <th>Jumlah Roll / Box</th>
                    <th style="text-align:right;">Hasil (Pcs)</th>
                    <th style="width:40px; text-align:center;">Del</th>
                  </tr>
                </thead>
                <tbody>${u}</tbody>
                <tfoot>
                  <tr>
                    <td colspan="3" style="text-align:right; font-weight:bold;">Total Sisa:</td>
                    <td id="sisa-total" style="text-align:right; font-weight:bold; color:var(--accent);">0</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <button class="btn btn-secondary btn-sm" id="btn-sisa-add" style="width:100%;">➕ Tambah Baris Sisa</button>
          </div>

          <!-- TABEL UTUH -->
          <div id="utuh-table-wrapper" style="${s?"display:block;":"display:none;"} background:var(--bg-surface); padding:var(--sp-3); border-radius:var(--radius-md); border:1px solid rgba(0,224,163,0.2); margin-bottom:var(--sp-3);">
            <h5 style="margin-bottom:var(--sp-2); border-bottom:1px solid var(--border); padding-bottom:var(--sp-2);">Tabel Utuh</h5>
            <div style="width:100%; overflow-x:auto; margin-bottom:var(--sp-3);">
              <table class="data-table" style="font-size:0.8rem; width:100%; min-width:200px;">
                <thead>
                  <tr>
                    <th style="width:30px; text-align:center;">#</th>
                    <th>Jumlah Utuh (Pcs / Roll)</th>
                    <th style="width:40px; text-align:center;">Del</th>
                  </tr>
                </thead>
                <tbody>${$}</tbody>
                <tfoot>
                  <tr>
                    <td style="text-align:right; font-weight:bold;">Total Utuh:</td>
                    <td id="utuh-total" style="text-align:left; font-weight:bold; color:var(--success);">0</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <button class="btn btn-secondary btn-sm" id="btn-utuh-row-add" style="width:100%;">➕ Tambah Baris Utuh</button>
          </div>

          <!-- GRAND TOTAL -->
          <div style="display:flex; flex-direction:column; gap:var(--sp-3); padding-top:var(--sp-3); border-top:2px dashed var(--border);">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="badge badge-warning" style="font-size:1rem; padding:8px 16px;">GRAND TOTAL FISIK (SISA + UTUH):</span>
              <span id="sisa-grand-total" style="font-size:1.5rem; font-weight:900; color:var(--text-primary);">0 Pcs</span>
            </div>
          </div>
        </div>
      `;const D=document.getElementById("sisa-kamus-info");D&&(_?D.innerHTML=`Berat Utuh = ${_.beratRollUtuh!=null?parseFloat(_.beratRollUtuh):"-"}kg &nbsp;|&nbsp; Berat Core = ${_.beratCore!=null?parseFloat(_.beratCore):"-"}kg`:D.innerHTML='<span style="color:var(--danger);">⚠️ Material ini belum ada di Kamus Opname. Konversi sisa kg→pcs tidak bisa dilakukan. Gunakan mode "Totalan Utuh (Pcs)" saja.</span>'),document.getElementById("cb-sisa-mode").addEventListener("change",V=>{c=V.target.checked,W()}),document.getElementById("cb-utuh-mode").addEventListener("change",V=>{s=V.target.checked,W()});const N=V=>{if(!_||!c)return 0;const ae=I[V],ne=ae.kg===""?0:parseFloat(ae.kg),oe=ae.sachet===""?0:parseFloat(ae.sachet);if(isNaN(ne)||isNaN(oe))return 0;const se=parseFloat(_.beratRollUtuh)||1,de=parseFloat(_.beratCore)||0;let ie=(ne-oe*de)/se;ie=Math.max(0,ie);const pe=Number(ie.toFixed(2)),ce=document.getElementById(`sisa-hasil-${V}`);return ce&&(ce.textContent=pe.toLocaleString("id-ID",{maximumFractionDigits:2})),pe},F=()=>{let V=0;c&&I.forEach((ie,pe)=>{V+=N(pe)});const ae=document.getElementById("sisa-total");ae&&(ae.textContent=V.toLocaleString("id-ID",{maximumFractionDigits:2}));let ne=0;s&&y.forEach(ie=>{const pe=ie.pcs===""?0:parseFloat(ie.pcs);isNaN(pe)||(ne+=pe)});const oe=document.getElementById("utuh-total");oe&&(oe.textContent=ne.toLocaleString("id-ID",{maximumFractionDigits:2}));const se=V+ne,de=document.getElementById("sisa-grand-total");return de&&(de.textContent=se.toLocaleString("id-ID",{maximumFractionDigits:2})+" Pcs"),M.disabled=se<=0,se};L.querySelectorAll(".sisa-kg, .sisa-sachet").forEach(V=>{V.addEventListener("input",F),V.addEventListener("change",ae=>{const ne=parseInt(ae.target.dataset.idx);ae.target.classList.contains("sisa-kg")?I[ne].kg=ae.target.value:I[ne].sachet=ae.target.value})}),L.querySelectorAll(".btn-sisa-del").forEach(V=>{V.addEventListener("click",ae=>{I.splice(parseInt(ae.currentTarget.dataset.idx),1),W()})});const z=document.getElementById("btn-sisa-add");z&&z.addEventListener("click",()=>{I.push({kg:"",sachet:""}),W()}),L.querySelectorAll(".sisa-utuh-pcs").forEach(V=>{V.addEventListener("input",F),V.addEventListener("change",ae=>{y[parseInt(ae.target.dataset.idx)].pcs=ae.target.value})}),L.querySelectorAll(".btn-utuh-row-del").forEach(V=>{V.addEventListener("click",ae=>{y.splice(parseInt(ae.currentTarget.dataset.idx),1),W()})});const q=document.getElementById("btn-utuh-row-add");q&&q.addEventListener("click",()=>{y.push({pcs:""}),W()}),F()}async function G(){const _=document.getElementById("utuh-barcode"),Z=document.getElementById("utuh-pcs");if(!_||!Z)return;const te=_.value.trim(),u=parseFloat(Z.value);if(!te||!u||u<=0){ToastComponent.show("Mohon scan barcode dan isi Qty PCS valid.","warning");return}M.disabled=!0,M.innerHTML='<div class="spinner" style="width:20px;height:20px;border-width:2px;display:inline-block;"></div> Memproses...';const $=A.value||null,D=await PMCStore.returnFromLine(te,u,$,"utuh");Q(te,B,S,u,"✅ UTUH",A.value,D),ee()}async function K(){var F;let _=0;if(c){const z=P.find(q=>q.materialName===B);z&&I.forEach(q=>{const Y=q.kg===""?0:parseFloat(q.kg),V=q.sachet===""?0:parseFloat(q.sachet);if(!isNaN(Y)&&!isNaN(V)){const ae=parseFloat(z.beratRollUtuh)||1,ne=parseFloat(z.beratCore)||0;_+=Math.max(0,(Y-V*ne)/ae)}})}let Z=0;s&&y.forEach(z=>{const q=z.pcs===""?0:parseFloat(z.pcs);isNaN(q)||(Z+=q)});const te=Number((_+Z).toFixed(2));if(te<=0){ToastComponent.show("Grand total harus lebih dari 0.","warning");return}const u=PMCStore.lineStock[S]||{},$=parseFloat(((F=u[B])==null?void 0:F.pcs)||0);if(te>$){ToastComponent.show(`Grand total (${te}) melebihi stok line (${$}).`,"warning");return}M.disabled=!0,M.innerHTML='<div class="spinner" style="width:20px;height:20px;border-width:2px;display:inline-block;"></div> Memproses...';const D=A.value||null,N=await PMCStore.returnSisaFromLine(S,B,te,D);Q("SISA (Virtual)",B,S,te,"⚠️ SISA",A.value,N),ee()}function Q(_,Z,te,u,$,D,N){const F=new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit",second:"2-digit"});let z="Otomatis";if(D){const q=PMCStore.transitInfoCache;if(q&&q.blocks)for(const Y of q.blocks){const V=(Y.rows||[]).find(ae=>ae.id===D);if(V){z=`${Y.blockCode}.${V.rowNumber}${V.isFlexible?" [SLOW]":""}`;break}}}e.unshift({time:F,material:`${_} - ${Z}`,pcs:u,condition:$,target:z,success:N.success,message:N.success?`Retur dari Line ${te} → ${z} | ${$} | ${PMCStore.formatNumber(u)} pcs — Menunggu verifikasi Transit`:N.message}),e.length>50&&e.pop(),N.success?ToastComponent.show("Retur berhasil diajukan! Menunggu verifikasi transit.","success"):ToastComponent.show("Gagal: "+N.message,"danger"),l()}function ee(){T="utuh",I=[{kg:"",sachet:""}],y=[{pcs:""}],c=!0,s=!1,L.innerHTML="",A.innerHTML='<option value="" style="color:#fff;background:#1a1a2e;">-- Otomatis --</option>',A.disabled=!0,M.disabled=!0,M.innerHTML="📤 Proses Retur ke Transit",O("utuh"),B&&(R(),j(B))}M.addEventListener("click",()=>{T==="utuh"?G():K()}),x.appendChild(E),x.appendChild(b),x.appendChild(f),x.appendChild(i),x.appendChild(t),x.appendChild(w),x.appendChild(L),x.appendChild(H),x.appendChild(A),x.appendChild(M),d.appendChild(x),p.appendChild(d);const U=document.createElement("div");U.className="card",U.style.minHeight="650px",U.style.display="flex",U.style.flexDirection="column",U.innerHTML='<h3 style="margin-bottom:var(--sp-3);padding-bottom:var(--sp-2);border-bottom:1px solid var(--border);">📜 Log Retur (Line ➔ Transit)</h3>';const X=document.createElement("div");X.id="scan-logs-container",X.style.flex="1",X.style.display="flex",X.style.flexDirection="column",X.style.gap="var(--sp-2)",X.style.overflowY="auto",X.style.maxHeight="550px",U.appendChild(X),p.appendChild(U),r.appendChild(p),a.appendChild(r),l(),TopbarComponent.render("/produksi/outbound")}function l(){const a=document.getElementById("scan-logs-container");if(a){if(e.length===0){a.innerHTML='<div style="text-align:center;color:var(--text-muted);padding:var(--sp-4);font-size:var(--fs-sm);">Belum ada aktivitas retur pada sesi ini.</div>';return}a.innerHTML=e.map(r=>`
      <div style="background:var(--bg-surface-2);padding:var(--sp-3);border-left:4px solid ${r.success?"var(--warning)":"var(--danger)"};border-radius:var(--radius-sm);display:flex;flex-direction:column;gap:6px;">
        <div style="display:flex;justify-content:space-between;font-size:var(--fs-xs);color:var(--text-muted);">
          <span>⏱ ${r.time}</span>
          <span style="font-weight:600;color:${r.success?"var(--warning)":"var(--danger)"}">${r.success?"🔄 MENUNGGU VERIFIKASI":"❌ GAGAL"}</span>
        </div>
        <div style="font-weight:600;font-size:var(--fs-sm);">${r.material}</div>
        ${r.success?`
          <div style="display:flex;gap:8px;font-size:var(--fs-xs);flex-wrap:wrap;">
            <span style="background:rgba(245,158,11,0.12);color:#f59e0b;padding:2px 8px;border-radius:100px;font-weight:600;">${r.condition}</span>
            <span style="background:rgba(0,210,255,0.12);color:var(--accent);padding:2px 8px;border-radius:100px;font-weight:600;">${PMCStore.formatNumber(r.pcs)} pcs</span>
            <span style="background:rgba(0,224,163,0.12);color:var(--success);padding:2px 8px;border-radius:100px;font-weight:600;">→ ${r.target}</span>
          </div>
        `:""}
        <div style="font-size:var(--fs-xs);color:var(--text-secondary);">${r.message}</div>
      </div>
    `).join("")}}return{render:n}})();window.ProduksiOutboundPage=vt;const kt=(()=>{let e="",S="",B="Handling";const T=["Handling","3M","Lantech","Gantry","Afkir"];function P(){if(window.location.hash!=="#/produksi/reject")return;ChartWrapper.destroyAll();const c=document.getElementById("page-content");c.innerHTML="";const s=document.createElement("div");s.className="page-enter";const o=document.createElement("div");o.className="page-header",o.innerHTML=`
      <div>
        <h2 class="page-title">Reject Out (Afkir Line)</h2>
        <p class="page-subtitle">Pilih line dan material untuk mengajukan pembuangan (Rijek). Pemotongan stok memerlukan verifikasi Transit.</p>
      </div>
    `,s.appendChild(o);const n=document.createElement("div");n.style.display="grid",n.style.gridTemplateColumns="380px 1fr",n.style.gap="var(--sp-6)",n.style.alignItems="start";const l=document.createElement("div");l.className="card",l.innerHTML=`
      <h3 style="margin-bottom:var(--sp-3);display:flex;align-items:center;gap:8px;">
        <span></span> Form Pengajuan Rijek
      </h3>
    `;const a=document.createElement("div");a.className="form-group";const r=document.createElement("label");r.className="form-label",r.textContent="Pilih Line Produksi";const k=document.createElement("select");k.className="form-input",k.style.color="#fff",k.style.background="rgba(0,0,0,0.2)";const h=Object.keys(PMCStore.lineStock||{}).sort();k.innerHTML='<option value="" style="color:#fff;background:#1a1a2e;">-- Pilih Line --</option>'+h.map(g=>`<option value="${g}" style="background:#1a1a2e;color:#fff;">Line ${g}</option>`).join("");const p=document.createElement("label");p.className="form-label",p.style.marginTop="var(--sp-3)",p.textContent="Pilih Material";const d=document.createElement("select");d.className="form-input",d.style.color="#fff",d.style.background="rgba(0,0,0,0.2)",d.innerHTML='<option value="" style="color:#fff;background:#1a1a2e;">-- Pilih Material --</option>',d.disabled=!0;const x=document.createElement("label");x.className="form-label",x.style.marginTop="var(--sp-3)",x.innerHTML='Qty Barang Rijek / Afkir (<span id="max-pcs-label" style="color:var(--warning-color);">Max: - PCS</span>)';const E=document.createElement("input");E.type="number",E.className="form-input",E.placeholder="Jumlah pcs yang di-reject...",E.autocomplete="off",E.style.color="#fff",E.style.fontSize="1.1rem",E.style.fontWeight="700",E.min="1";const b=document.createElement("label");b.className="form-label",b.style.marginTop="var(--sp-3)",b.textContent="Kriteria Rijek";const v=document.createElement("select");v.className="form-input",v.style.color="#fff",v.style.background="rgba(0,0,0,0.2)",T.forEach(g=>{const L=document.createElement("option");L.value=g,L.textContent=g,L.style.background="#1a1a2e",L.style.color="#fff",v.appendChild(L)}),v.value=B,v.addEventListener("change",g=>B=g.target.value);let m=0;k.addEventListener("change",g=>{if(e=g.target.value,S="",E.value="",m=0,document.getElementById("max-pcs-label").innerText="Max: - PCS",!e){d.innerHTML='<option value="" style="color:#fff;background:#1a1a2e;">-- Pilih Material --</option>',d.disabled=!0,f.disabled=!0;return}const L=Object.keys(PMCStore.lineStock[e]||{});d.innerHTML='<option value="" style="color:#fff;background:#1a1a2e;">-- Pilih Material --</option>'+L.map(H=>`<option value="${H}" style="background:#1a1a2e;color:#fff;">${H}</option>`).join(""),d.disabled=!1,f.disabled=!0}),d.addEventListener("change",g=>{if(S=g.target.value,S){const L=(PMCStore.lineStock[e]||{})[S];m=L?parseFloat(L.pcs||0):0,document.getElementById("max-pcs-label").innerText=`Max: ${PMCStore.formatNumber(m)} PCS`,f.disabled=!1}else m=0,document.getElementById("max-pcs-label").innerText="Max: - PCS",f.disabled=!0});const f=document.createElement("button");f.className="btn btn-primary",f.style.cssText="width:100%; padding:14px; font-size:1.05rem; margin-top:var(--sp-4); font-weight:bold; background:linear-gradient(45deg, #ec4899, #ef4444); border:none; box-shadow:0 4px 15px rgba(236,72,153,0.3); color:#fff;",f.textContent="📤 Ajukan Verifikasi Rijek",f.disabled=!0;const i=async()=>{const g=parseFloat(E.value);if(!e||!S||f.disabled){ToastComponent.show("Mohon pilih Line dan Material","warning");return}if(!g||g<=0||g>m){ToastComponent.show(`Mohon isi Qty PCS yang valid (Maks: ${m})`,"warning"),E.focus();return}f.disabled=!0,f.innerHTML='<div class="spinner" style="width:20px;height:20px;border-width:2px;display:inline-block;"></div> Mengajukan...',await I(e,S,g,B),E.value="",f.disabled=!1,f.innerHTML="📤 Ajukan Verifikasi Rijek",y()};f.addEventListener("click",i),a.appendChild(r),a.appendChild(k),a.appendChild(p),a.appendChild(d),a.appendChild(x),a.appendChild(E),a.appendChild(b),a.appendChild(v),a.appendChild(f),l.appendChild(a),n.appendChild(l);const t=document.createElement("div");t.className="card",t.style.minHeight="650px",t.style.display="flex",t.style.flexDirection="column",t.innerHTML='<h3 style="margin-bottom:var(--sp-4);padding-bottom:var(--sp-2);border-bottom:1px solid var(--border-color);">📊 Laporan Rijek Hari Ini</h3>';const w=document.createElement("div");w.id="reject-summary-container",w.style.display="flex",w.style.gap="var(--sp-2)",w.style.flexWrap="wrap",w.style.marginBottom="var(--sp-4)",t.appendChild(w),t.innerHTML+='<h4 style="margin-bottom:var(--sp-2);color:var(--text-secondary);">📜 Log Rijek Terakhir</h4>';const C=document.createElement("div");C.id="reject-logs-container",C.style.flex="1",C.style.display="flex",C.style.flexDirection="column",C.style.gap="var(--sp-2)",C.style.overflowY="auto",C.style.maxHeight="450px",t.appendChild(C),n.appendChild(t),s.appendChild(n),c.appendChild(s),y(),TopbarComponent.render("/produksi/reject")}async function I(c,s,o,n){const l=await PMCStore.rejectFromLine(c,s,o,n);l.success?ToastComponent.show("Rijek berhasil diajukan ke Transit.","success"):ToastComponent.show("Gagal: "+l.message,"danger")}async function y(){const c=document.getElementById("reject-logs-container"),s=document.getElementById("reject-summary-container");if(!c||!s)return;const o=await PMCStore.getLineRejects(""),n={};T.forEach(a=>n[a]=0);let l=0;if(o.filter(a=>a.status!=="rejected").forEach(a=>{n[a.reason]!==void 0?n[a.reason]+=parseFloat(a.pcs||0):n[a.reason]=parseFloat(a.pcs||0),l+=parseFloat(a.pcs||0)}),s.innerHTML=T.map(a=>`
      <div style="flex:1; min-width:80px; background:rgba(236, 72, 153, 0.1); border:1px solid rgba(236,72,153,0.3); padding:var(--sp-2); border-radius:var(--radius-sm); text-align:center;">
        <div style="font-size:var(--fs-xs); color:var(--text-secondary);">${a}</div>
        <div style="font-size:1.1rem; font-weight:700; color:#ec4899;">${PMCStore.formatNumber(n[a])}</div>
      </div>
    `).join("")+`
      <div style="flex:1; min-width:80px; background:rgba(255, 61, 113, 0.2); border:1px solid rgba(255,61,113,0.5); padding:var(--sp-2); border-radius:var(--radius-sm); text-align:center;">
        <div style="font-size:var(--fs-xs); color:var(--text-primary);">Total Hari Ini</div>
        <div style="font-size:1.1rem; font-weight:800; color:#ff3d71;">${PMCStore.formatNumber(l)}</div>
      </div>
    `,o.length===0){c.innerHTML='<div style="text-align:center;color:var(--text-muted);padding:var(--sp-4);font-size:var(--fs-sm);">Belum ada pengajuan rijek hari ini.</div>';return}c.innerHTML=o.map(a=>{const r=a.time?a.time.substring(11,19):"?";let k="var(--warning-color)",h="⏳ Menunggu Verifikasi";return a.status==="approved"?(k="var(--success-color)",h="✅ Disetujui (Terpotong)"):a.status==="rejected"&&(k="var(--danger-color)",h="❌ Ditolak"),`
      <div style="background:var(--bg-secondary);padding:var(--sp-3);border-left:4px solid ${k};border-radius:var(--radius-sm);display:flex;flex-direction:column;gap:6px;">
        <div style="display:flex;justify-content:space-between;font-size:var(--fs-xs);color:var(--text-muted);">
          <span>⏱ ${r} | Line ${a.line}</span>
          <span style="font-weight:600;color:${k};">${h}</span>
        </div>
        <div style="font-weight:600;font-size:var(--fs-sm);">${a.materialName}</div>
        <div style="display:flex;gap:8px;font-size:var(--fs-xs);flex-wrap:wrap;">
          <span style="background:rgba(236,72,153,0.12);color:#ec4899;padding:2px 8px;border-radius:100px;font-weight:600;">${a.reason}</span>
          <span style="background:rgba(245,158,11,0.12);color:var(--warning-color);padding:2px 8px;border-radius:100px;font-weight:600;">${PMCStore.formatNumber(a.pcs)} pcs</span>
        </div>
      </div>
    `}).join("")}return{render:P}})();window.ProduksiRejectPage=kt;const xt=(()=>{let e="";function S(){if(window.location.hash!=="#/produksi/onhand")return;ChartWrapper.destroyAll();const B=document.getElementById("page-content");B.innerHTML="";const T=document.createElement("div");T.className="page-enter";const P=document.createElement("div");P.className="page-header",P.innerHTML=`
      <div>
        <h2 class="page-title">📦 Stock On Hand (Produksi Line)</h2>
        <p class="page-subtitle">Pantau ketersediaan material per line produksi secara real-time</p>
      </div>
    `,T.appendChild(P);const I=new Set;(PMCStore.linePerSku||[]).forEach(b=>{b&&b.line&&I.add(b.line)}),(PMCStore.schedules||[]).forEach(b=>{b&&b.line&&I.add(b.line)}),(PMCStore.getBlockLayout()||[]).forEach(b=>{(b.rows||[]).forEach(v=>{v.assignedLines&&Array.isArray(v.assignedLines)?v.assignedLines.forEach(m=>I.add(m)):v.lines&&Array.isArray(v.lines)&&v.lines.forEach(m=>I.add(m))})}),(PMCStore.lineBarcodes||[]).forEach(b=>{b&&b.line&&I.add(b.line)}),Object.keys(PMCStore.lineStock||{}).forEach(b=>I.add(b));const c=[...I].sort();!e&&c.length>0&&(e=c[0]);const s=document.createElement("div");s.style.display="flex",s.style.alignItems="center",s.style.gap="12px",s.style.marginBottom="var(--sp-4)";const o=document.createElement("span");o.style.fontSize="var(--fs-sm)",o.style.fontWeight="600",o.textContent="🏢 Pilih Line Produksi:",s.appendChild(o);const n=document.createElement("select");if(n.className="form-input",n.style.width="auto",n.style.minWidth="200px",c.length===0?n.innerHTML='<option value="">-- Tidak ada data --</option>':c.forEach(b=>{n.innerHTML+=`<option value="${b}" ${e===b?"selected":""}>Line ${b}</option>`}),n.addEventListener("change",b=>{e=b.target.value,S()}),s.appendChild(n),T.appendChild(s),!e){T.appendChild(document.createElement("br"));const b=document.createElement("div");b.className="alert alert-info",b.textContent="Belum ada data line atau material dialokasikan.",T.appendChild(b),B.appendChild(T),TopbarComponent.render("/produksi/onhand");return}const l=PMCStore.lineStock[e]||{},a=PMCStore.getLineBarcodes(e),r=Object.values(l).reduce((b,v)=>b+v.qty,0),k=a.length,h=document.createElement("div");h.style.display="grid",h.style.gridTemplateColumns="repeat(auto-fit, minmax(200px, 1fr))",h.style.gap="var(--sp-4)",h.style.marginBottom="var(--sp-6)",h.innerHTML=`
      <div class="stat-card">
        <div class="stat-icon" style="background:rgba(108, 92, 231, 0.1);color:var(--primary-color);">📦</div>
        <div>
          <div class="stat-value">${r}</div>
          <div class="stat-label">Total Material (Pallet)</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:rgba(16, 185, 129, 0.1);color:var(--success-color);">📋</div>
        <div>
          <div class="stat-value">${k}</div>
          <div class="stat-label">Total Barcode Aktif</div>
        </div>
      </div>
    `,T.appendChild(h);const p=document.createElement("div");p.className="card",p.innerHTML=`<h3 style="margin-bottom:var(--sp-4);">Tabel Stok Line ${e}</h3>`;const d=document.createElement("div");d.className="data-table",d.style.width="100%";let x="";const E=Object.keys(l).sort();E.length===0?x=`<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:var(--sp-4);">Tidak ada stok di Line ${e}</td></tr>`:E.forEach(b=>{const v=l[b],f=a.filter(i=>i.material===b).map(i=>`<span class="badge badge-primary" style="font-size:10px;" title="Supplier: ${i.supplier}
In: ${i.timeIn} (${i.dateIn})">${i.barcode}</span>`).join(" ");x+=`
          <tr>
            <td style="font-weight:600;">${b}</td>
            <td><strong>${v.qty}</strong> Pallet</td>
            <td><strong>${PMCStore.formatNumber(v.pcs)}</strong> ${PMCStore.getMaterialUOM(b)}</td>
            <td>${f||"-"}</td>
          </tr>
        `}),d.innerHTML=`
      <table style="width:100%;border-collapse:collapse;text-align:left;">
        <thead>
          <tr style="border-bottom:2px solid var(--border-color);color:var(--text-secondary);font-size:var(--fs-sm);">
            <th style="padding:var(--sp-3) var(--sp-2);">Material</th>
            <th style="padding:var(--sp-3) var(--sp-2);">Qty (Pallet)</th>
            <th style="padding:var(--sp-3) var(--sp-2);">Qty (Pcs)</th>
            <th style="padding:var(--sp-3) var(--sp-2);">Barcode Aktif (Hover for info)</th>
          </tr>
        </thead>
        <tbody>
          ${x}
        </tbody>
      </table>
    `,p.appendChild(d),T.appendChild(p),B.appendChild(T),TopbarComponent.render("/produksi/onhand")}return PMCStore.on("linePerSkuChanged",()=>{window.location.hash==="#/produksi/onhand"&&S()}),PMCStore.on("stockChanged",()=>{window.location.hash==="#/produksi/onhand"&&S()}),PMCStore.on("layoutChanged",()=>{window.location.hash==="#/produksi/onhand"&&S()}),PMCStore.on("scheduleChanged",()=>{window.location.hash==="#/produksi/onhand"&&S()}),{render:S}})();window.ProduksiOnhandPage=xt;const wt=(()=>{let e=[],S=!1,B=null,T={currentPage:1,totalPages:1};async function P(o=1){const n=new Date().toISOString().split("T")[0],l=await PMCStore.getBppHistory(n,o,50);e=l.data||[],T=l.metadata||{currentPage:1,totalPages:1},c()}function I(){if(window.location.hash!=="#/produksi/bpp")return;ChartWrapper.destroyAll();const o=document.getElementById("page-content");o.innerHTML="";const n=document.createElement("div");n.className="page-enter";const l=document.createElement("div");l.className="page-header",l.innerHTML=`
      <div>
        <h2 class="page-title">BPP (Verifikasi Hasil Produksi)</h2>
        <p class="page-subtitle">Input hasil produksi (BPP) untuk memotong otomatis stok raw material dari line produksi.</p>
      </div>
    `,n.appendChild(l);const a=document.createElement("div");a.style.display="grid",a.style.gridTemplateColumns="1fr 2fr",a.style.gap="var(--sp-6)",a.style.alignItems="start";const r=document.createElement("div");r.className="card",r.id="bpp-form-card",a.appendChild(r);const k=document.createElement("div");k.className="card",k.innerHTML=`
      <h3 style="margin-bottom:var(--sp-3); border-bottom: 1px solid var(--border-color); padding-bottom: var(--sp-2);">📜 Riwayat BPP Hari Ini</h3>
      <div id="bpp-table-container" style="overflow-x:auto;"></div>
    `,a.appendChild(k),n.appendChild(a),o.appendChild(n),y(),P(),TopbarComponent.render("/produksi/bpp"),PMCStore.off&&(PMCStore.off("skuChanged",y),PMCStore.off("linePerSkuChanged",y),PMCStore.off("scheduleChanged",y)),PMCStore.on&&(PMCStore.on("skuChanged",y),PMCStore.on("linePerSkuChanged",y),PMCStore.on("scheduleChanged",y))}function y(){const o=document.getElementById("bpp-form-card");if(!o)return;const n=new Date().toISOString().split("T")[0],l=new Set;(typeof PMCStore.getLinePerSku=="function"?PMCStore.getLinePerSku():[]).forEach(v=>{v.line&&l.add(v.line)});const r=Array.isArray(PMCStore.schedules)?PMCStore.schedules:[];r.forEach(v=>{v.line&&l.add(v.line)});const k=[...l].sort();o.innerHTML=`
      <h3 id="form-title" style="margin-bottom:var(--sp-3); border-bottom: 1px solid var(--border-color); padding-bottom: var(--sp-2); display:flex; justify-content:space-between;">
        <span>${S?"Edit Data BPP":"Input BPP Baru"}</span>
        ${S?'<button id="btn-cancel-edit" class="btn btn-sm btn-danger">Batal Edit</button>':""}
      </h3>
      
      <div class="form-group" style="margin-bottom:var(--sp-3);">
        <label class="form-label">Tanggal Produksi</label>
        <input type="date" id="bpp-date" class="form-input" value="${n}" ${S?"disabled":""}>
      </div>

      <div class="form-group" style="margin-bottom:var(--sp-3);">
        <label class="form-label">Line Produksi</label>
        <select id="bpp-line" class="form-input" ${S?"disabled":""}>
          <option value="">-- Pilih Line --</option>
          ${k.map(v=>`<option value="${v}">${v}</option>`).join("")}
        </select>
      </div>

      <div class="form-group" style="margin-bottom:var(--sp-3);">
        <label class="form-label">SKU Produk Jadi</label>
        <select id="bpp-sku" class="form-input">
          <option value="">-- Pilih Line Dahulu --</option>
        </select>
      </div>

      <div id="schedule-warning" style="display:none; padding:var(--sp-3); background:var(--danger-color); color:white; border-radius:var(--radius-sm); margin-bottom:var(--sp-3); font-size:14px; font-weight:bold;">
      </div>

      <div class="form-group" style="margin-bottom:var(--sp-3);">
        <label class="form-label">Nomor BPP (Opsional)</label>
        <input type="text" id="bpp-number" class="form-input" placeholder="Otomatis jika kosong..." ${S?"disabled":""}>
      </div>

      <div style="display:flex; gap:var(--sp-3); margin-bottom:var(--sp-4);">
        <div class="form-group" style="flex:1;">
          <label class="form-label">Shift</label>
          <select id="bpp-shift" class="form-input" ${S?"disabled":""}>
            <option value="1">Shift 1</option>
            <option value="2">Shift 2</option>
            <option value="3">Shift 3</option>
          </select>
        </div>
        <div class="form-group" style="flex:2;">
          <label class="form-label">Transfer Qty (BOX)</label>
          <input type="number" id="bpp-qty" class="form-input" min="1" placeholder="Misal: 100">
        </div>
      </div>

      <button id="btn-submit" class="btn btn-primary" style="width:100%; font-weight:bold;">
        ${S?"Simpan Perubahan":"Proses Potong RM & Simpan BPP"}
      </button>
    `,S&&document.getElementById("btn-cancel-edit").addEventListener("click",()=>{S=!1,B=null,y()});const h=document.getElementById("bpp-line"),p=document.getElementById("bpp-sku"),d=document.getElementById("bpp-date"),x=document.getElementById("schedule-warning"),E=()=>{const v=h.value,m=d.value;if(!v||!m){p.innerHTML='<option value="">-- Pilih Line Dahulu --</option>';return}const f=r.filter(C=>C.date===m&&C.line===v),i=new Set(f.map(C=>C.skuId)),w=(Array.isArray(PMCStore.skuList)?PMCStore.skuList:[]).filter(C=>i.has(C.id));w.length===0?p.innerHTML='<option value="">-- Tidak ada SKU terjadwal --</option>':(p.innerHTML=`
          <option value="">-- Pilih SKU (${w.length}) --</option>
          ${w.map(C=>`<option value="${C.id}">${C.code} - ${C.name}</option>`).join("")}
        `,w.length===1&&(p.value=w[0].id))},b=async()=>{const v=h.value,m=p.value,f=d.value;if(v&&m&&f){x.style.display="none";const i=await PMCStore.verifyBppSku(f,v,m);i.match||(x.style.display="block",x.innerHTML=`⚠️ PERINGATAN: ${i.message}<br><small style="font-weight:normal;">Tetap dapat dilanjutkan jika memang diperlukan.</small>`)}};h.addEventListener("change",()=>{E(),b()}),d.addEventListener("change",()=>{E(),b()}),p.addEventListener("change",b),h.value&&E(),S&&h.value&&setTimeout(()=>{E(),setTimeout(()=>{const v=e.find(m=>m.id===B);v&&(p.value=v.skuId)},50)},0),document.getElementById("btn-submit").addEventListener("click",async()=>{const v=h.value,m=p.value,f=d.value,i=document.getElementById("bpp-number").value,t=parseInt(document.getElementById("bpp-qty").value,10),w=parseInt(document.getElementById("bpp-shift").value,10);if(!v||!m||!f||!t||t<=0){ToastComponent.show("Mohon lengkapi semua data wajib","warning");return}const C=document.getElementById("btn-submit");C.disabled=!0,C.textContent="Memproses...";let g;S?g=await PMCStore.editBpp(B,{qty:t,skuId:m}):g=await PMCStore.submitBpp({line:v,skuId:m,date:f,qty:t,shift:w,bppNumber:i}),C.disabled=!1,C.textContent=S?"💾 Simpan Perubahan":"✔️ Proses Potong RM & Simpan BPP",g.success?(ToastComponent.show(S?"BPP berhasil di-edit!":"BPP berhasil disimpan!","success"),S=!1,B=null,y(),P()):ToastComponent.show("Gagal: "+g.message,"danger")})}function c(){const o=document.getElementById("bpp-table-container");if(!o)return;if(e.length===0){o.innerHTML='<div style="padding:var(--sp-4); text-align:center; color:var(--text-muted); font-style:italic;">Belum ada riwayat hari ini.</div>';return}let n=`
      <table class="data-table">
        <thead>
          <tr>
            <th>BPP Number</th>
            <th>Tgl / Shift</th>
            <th>Line</th>
            <th>Produk (SKU)</th>
            <th>Qty (BOX)</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
    `;e.forEach(r=>{const k=PMCStore.skuList?PMCStore.skuList.find(d=>d.id===r.skuId):null,h=k?`${k.code} - ${k.name}`:r.skuId,p=new Date(r.createdAt).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"});n+=`
        <tr>
          <td><strong>${r.bppNumber}</strong><br><small style="color:var(--text-muted);">${p}</small></td>
          <td>${r.date.split("T")[0]} / Shift ${r.shift}</td>
          <td><span class="badge badge-accent">${r.line}</span></td>
          <td>${h}</td>
          <td>${r.qty}</td>
          <td><span class="badge ${r.status==="edited"?"badge-warning":"badge-success"}">${r.status.toUpperCase()}</span></td>
          <td>
            <button class="btn btn-sm btn-primary edit-bpp-btn" data-id="${r.id}" data-obj='${JSON.stringify(r)}' style="font-size:12px; padding:4px 8px;">Edit</button>
            <button class="btn btn-sm btn-secondary view-bpp-btn" data-id="${r.id}" data-obj='${JSON.stringify(r.items)}' style="font-size:12px; padding:4px 8px;">Audit BOM</button>
          </td>
        </tr>
      `}),n+="</tbody></table>",T&&T.totalPages>1&&(n+=`
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:var(--sp-3);">
          <div style="font-size:14px; color:var(--text-muted);">
            Halaman ${T.currentPage} dari ${T.totalPages} (Total ${T.totalCount} data)
          </div>
          <div style="display:flex; gap:var(--sp-2);">
            <button class="btn btn-sm btn-secondary" id="btn-prev-page" ${T.currentPage<=1?"disabled":""}>&laquo; Sebelumnya</button>
            <button class="btn btn-sm btn-secondary" id="btn-next-page" ${T.currentPage>=T.totalPages?"disabled":""}>Selanjutnya &raquo;</button>
          </div>
        </div>
      `),o.innerHTML=n;const l=document.getElementById("btn-prev-page"),a=document.getElementById("btn-next-page");l&&l.addEventListener("click",()=>{T.currentPage>1&&P(T.currentPage-1)}),a&&a.addEventListener("click",()=>{T.currentPage<T.totalPages&&P(T.currentPage+1)}),o.querySelectorAll(".edit-bpp-btn").forEach(r=>{r.addEventListener("click",k=>{const h=JSON.parse(k.target.getAttribute("data-obj"));S=!0,B=h.id,y(),setTimeout(()=>{document.getElementById("bpp-date").value=h.date.split("T")[0],document.getElementById("bpp-line").value=h.line,document.getElementById("bpp-number").value=h.bppNumber,document.getElementById("bpp-shift").value=h.shift,document.getElementById("bpp-qty").value=h.qty,document.getElementById("bpp-line").disabled=!0,document.getElementById("bpp-date").disabled=!0,document.getElementById("bpp-number").disabled=!0,document.getElementById("bpp-shift").disabled=!0},100)})}),o.querySelectorAll(".view-bpp-btn").forEach(r=>{r.addEventListener("click",k=>{const h=JSON.parse(k.target.getAttribute("data-obj"));s(h)})})}function s(o){let n="";o.forEach(a=>{n+=`<tr><td>${a.materialName}</td><td style="text-align:right;">${parseFloat(a.qtyDeducted).toFixed(2)}</td></tr>`});const l=`
      <div id="bpp-audit-modal" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); display:flex; align-items:center; justify-content:center; z-index:10000;">
        <div style="background:var(--bg-main); padding:var(--sp-5); border-radius:var(--radius-lg); width:90%; max-width:500px;">
          <h3 style="margin-bottom:var(--sp-3);">Audit Potongan Material BPP</h3>
          <p style="color:var(--text-muted); font-size:14px; margin-bottom:var(--sp-4);">Daftar raw material yang otomatis terpotong berdasarkan konversi BOM.</p>
          <table class="data-table" style="margin-bottom:var(--sp-4);">
            <thead><tr><th>Material</th><th style="text-align:right;">Qty Dipotong (PCS)</th></tr></thead>
            <tbody>${n}</tbody>
          </table>
          <button id="close-audit-modal" class="btn btn-secondary" style="width:100%;">Tutup</button>
        </div>
      </div>
    `;document.body.insertAdjacentHTML("beforeend",l),document.getElementById("close-audit-modal").addEventListener("click",()=>{document.getElementById("bpp-audit-modal").remove()})}return{render:I}})();window.ProduksiBppPage=wt;const St=(()=>{let e={startDate:"",endDate:"",material:"ALL",line:"ALL"};async function S(){if(window.location.hash!=="#/produksi/mutation")return;ChartWrapper.destroyAll();const B=document.getElementById("page-content");B.innerHTML="";const T=document.createElement("div");T.className="page-enter";try{let E=function(){if(typeof XLSX>"u"){ToastComponent.show("Library Excel belum dimuat!","error");return}const b=e.startDate||e.endDate?`${e.startDate||"Awal"} s/d ${e.endDate||"Akhir"}`:"Semua Waktu",v=[["Laporan Mutasi Stok Produksi (Line)"],["Filter Tanggal:",b],["Filter Material:",e.material],["Filter Line:",e.line],[],["Material","UOM","Saldo Awal","Masuk (Transit)","Pakai (BPP)","Retur","Rijek","Adj (Opname)","Saldo Akhir","Stok Aktual","Selisih"]];d.forEach(i=>{v.push([i.material,i.uom,i.initial,i.inbound,i.consume,i.returnOut,i.reject,i.adjust,i.final,i.actualStock!==null?i.actualStock:"-",i.selisih!==null?i.selisih:0])});const m=XLSX.utils.aoa_to_sheet(v),f=XLSX.utils.book_new();XLSX.utils.book_append_sheet(f,m,"Mutasi Produksi"),XLSX.writeFile(f,"Mutasi_Stok_Produksi.xlsx"),ToastComponent.show("Berhasil diekspor ke Excel","success")};const P=document.createElement("div");P.className="page-header",P.innerHTML=`
        <div>
          <h2 class="page-title">Mutasi Stok Produksi (Line)</h2>
          <p class="page-subtitle">Laporan pergerakan stok bahan baku di lini produksi: Penerimaan, Pemakaian (BPP), Retur, Rijek, dan Opname.</p>
        </div>
        <div style="display:flex; gap: 8px;">
          <button id="btn-export-line-excel" class="btn btn-success">Export Excel</button>
        </div>
      `,T.appendChild(P),await PMCStore.loadLineMutationsFromAPI(e),PMCStore.loadLineMutationReportFromAPI&&await PMCStore.loadLineMutationReportFromAPI(e);const I=document.createElement("div");I.className="section",I.style.display="flex",I.style.gap="var(--sp-4)",I.style.flexWrap="wrap",I.style.alignItems="end";const y=document.createElement("div");y.className="form-group",y.style.flex="1",y.style.minWidth="150px",y.innerHTML=`<label class="form-label">Dari Tanggal</label><input type="date" id="filter-line-date-start" class="form-control" value="${e.startDate}">`;const c=document.createElement("div");c.className="form-group",c.style.flex="1",c.style.minWidth="150px",c.innerHTML=`<label class="form-label">Sampai Tanggal</label><input type="date" id="filter-line-date-end" class="form-control" value="${e.endDate}">`;const s=document.createElement("div");s.className="form-group",s.style.flex="1",s.style.minWidth="180px";let o='<option value="ALL">Semua Material</option>';const n=new Set;PMCStore.bomData.forEach(b=>b.components.forEach(v=>n.add(v.name))),Array.from(n).sort().forEach(b=>{o+=`<option value="${b}" ${e.material===b?"selected":""}>${b}</option>`}),s.innerHTML=`<label class="form-label">Material</label><select id="filter-line-mat" class="form-control">${o}</select>`;const l=document.createElement("div");l.className="form-group",l.style.flex="1",l.style.minWidth="150px";const a=new Set,r=PMCStore.lineStock;r&&typeof r=="object"&&Object.keys(r).forEach(b=>a.add(b)),(Array.isArray(PMCStore.schedules)?PMCStore.schedules:[]).forEach(b=>{b.line&&a.add(b.line)}),["A","B","C","D","E"].forEach(b=>a.add(b));const h=["ALL",...Array.from(a).sort()];let p="";h.forEach(b=>{p+=`<option value="${b}" ${e.line===b?"selected":""}>${b==="ALL"?"Semua Line":b}</option>`}),l.innerHTML=`<label class="form-label">Line Produksi</label><select id="filter-line-line" class="form-control">${p}</select>`,I.appendChild(y),I.appendChild(c),I.appendChild(s),I.appendChild(l),T.appendChild(I),setTimeout(()=>{["line-date-start","line-date-end","line-mat","line-line"].forEach(v=>{const m=document.getElementById(`filter-${v}`);m&&m.addEventListener("change",f=>{v==="line-date-start"?e.startDate=f.target.value:v==="line-date-end"?e.endDate=f.target.value:v==="line-mat"?e.material=f.target.value:v==="line-line"&&(e.line=f.target.value),S()})});const b=document.getElementById("btn-export-line-excel");b&&b.addEventListener("click",E)},0);const{reportList:d}=PMCStore.getLineMutationReport(e),x=document.createElement("div");if(x.className="section",x.style.overflowX="auto",d.length===0)x.innerHTML='<div class="empty-state">Belum ada data mutasi produksi yang sesuai dengan filter.</div>';else{const b=L=>typeof L=="number"?L.toLocaleString("id-ID"):L,v=d.filter(L=>L.selisih!==null&&Math.abs(L.selisih)>1e-4).length;if(v>0){const L=document.createElement("div");L.className="alert alert-warning",L.style.marginBottom="var(--sp-4)",L.innerHTML=`⚠️ Terdeteksi <strong>${v} item</strong> dengan selisih antara Saldo Akhir (Buku) dan Stok Aktual (Line).`,x.appendChild(L)}const m=`
          <style>
            .table-line-premium {
              width: 100%;
              border-collapse: separate;
              border-spacing: 0;
              background: rgba(16, 25, 45, 0.4);
              backdrop-filter: blur(12px);
              border-radius: 12px;
              overflow: hidden;
              border: 1px solid rgba(0, 195, 255, 0.15);
              box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
              margin-top: 10px;
            }
            .table-line-premium thead th {
              background: rgba(0, 195, 255, 0.08);
              color: #00c3ff;
              font-weight: 600;
              letter-spacing: 0.8px;
              text-transform: uppercase;
              font-size: 0.7rem;
              padding: 12px 14px;
              border-bottom: 2px solid rgba(0, 195, 255, 0.2);
              white-space: nowrap;
            }
            .table-line-premium tbody td {
              padding: 10px 14px;
              font-size: 0.85rem;
              border-bottom: 1px solid rgba(255, 255, 255, 0.03);
              vertical-align: middle;
              color: #e0e5ec;
              transition: all 0.2s ease;
            }
            .table-line-premium tbody tr:last-child td { border-bottom: none; }
            .table-line-premium tbody tr { transition: all 0.2s ease; }
            .table-line-premium tbody tr:hover { background: rgba(0, 195, 255, 0.05); transform: scale(1.002); }
            .table-line-premium tbody tr:hover td { color: #fff; }
          </style>
        `,f=`
          <thead>
            <tr>
              <th>Material / Produk</th>
              <th class="align-center">UOM</th>
              <th class="align-right">Saldo Awal</th>
              <th class="align-right">Masuk (Transit)</th>
              <th class="align-right">Pakai (BPP)</th>
              <th class="align-right">Retur (Transit)</th>
              <th class="align-right">Rijek</th>
              <th class="align-right">Adj (Opname)</th>
              <th class="align-right col-highlight">Saldo Akhir</th>
              <th class="align-right col-actual">Stok Aktual</th>
              <th class="align-right">Selisih</th>
            </tr>
          </thead>
        `,i=L=>L>0?`<span class="pill pill-in">+${b(L)}</span>`:'<span class="pill pill-neutral">-</span>',t=L=>L>0?`<span class="pill pill-out">-${b(L)}</span>`:'<span class="pill pill-neutral">-</span>',w=L=>L!==0?`<span class="pill pill-adj">${L>0?"+":""}${b(L)}</span>`:'<span class="pill pill-neutral">-</span>',C=`
          <tbody>
            ${d.map(L=>{const H=L.selisih!==null&&Math.abs(L.selisih)>1e-4,A=H?"background: rgba(255, 61, 113, 0.05); border-left: 3px solid #ff3d71;":"";let M='<span class="pill pill-neutral">0</span>';if(H){const O=L.selisih>0?"+":"";M=`<span class="pill ${L.selisih>0?"badge-danger-glow":"badge-warning"}">${O}${b(L.selisih)}</span>`}return`
                <tr style="${A}">
                  <td style="font-weight:600; letter-spacing: 0.3px;">${L.material}</td>
                  <td class="align-center" style="color: #a0aec0; font-size: 0.75rem;">${L.uom}</td>
                  <td class="align-right font-monospace">${b(L.initial)}</td>
                  <td class="align-right">${i(L.inbound)}</td>
                  <td class="align-right">${t(L.consume)}</td>
                  <td class="align-right">${t(L.returnOut)}</td>
                  <td class="align-right">${t(L.reject)}</td>
                  <td class="align-right">${w(L.adjust)}</td>
                  <td class="align-right col-highlight font-monospace" style="font-size: 0.95rem;">${b(L.final)}</td>
                  <td class="align-right col-actual font-monospace" style="font-size: 0.95rem;">${L.actualStock!==null?b(L.actualStock):"-"}</td>
                  <td class="align-right">${M}</td>
                </tr>
              `}).join("")}
          </tbody>
        `,g=document.createElement("table");g.className="table table-line-premium",g.innerHTML=`${m}${f}${C}`,x.appendChild(g)}T.appendChild(x)}catch(P){console.error("Render Error:",P);const I=document.createElement("div");I.className="section alert alert-danger",I.innerHTML=`⚠️ <strong>Sistem Error:</strong> ${P.message}`,T.appendChild(I)}B.appendChild(T),TopbarComponent.render("/produksi/mutation")}return{render:S}})();window.ProduksiMutasiPage=St;const Et=(()=>{let e=[],S="",B="DAILY",T=[],P=[],I="",y=!0,c=!1,s=[{kg:"",sachet:""}],o=[{pcs:""}];async function n(){e=await PMCStore.getLineOpnames({line:S||void 0}),x()}async function l(){try{const b=await PMCStore.safeFetch(`${PMCStore.API_BASE}/master/kamus-opname`);b.ok&&(P=await b.json())}catch(b){console.warn("Gagal memuat kamus opname",b)}}function a(){if(window.location.hash!=="#/produksi/opname")return;P.length===0&&l(),ChartWrapper.destroyAll();const b=document.getElementById("page-content");b.innerHTML="";const v=document.createElement("div");v.className="page-enter";const m=document.createElement("div");m.className="page-header",m.innerHTML=`
      <div>
        <h2 class="page-title">Opname Stok Produksi (Line)</h2>
        <p class="page-subtitle">Stock check harian, mingguan, atau bulanan untuk lini produksi. Selisih akan otomatis dicatat sebagai mutasi penyesuaian.</p>
      </div>
    `,v.appendChild(m);const f=document.createElement("div");f.style.display="grid",f.style.gridTemplateColumns="1.3fr 1fr",f.style.gap="var(--sp-6)",f.style.alignItems="start";const i=document.createElement("div");i.className="card",i.id="opname-form-card",f.appendChild(i);const t=document.createElement("div");t.className="card",t.innerHTML=`
      <h3 style="margin-bottom:var(--sp-3); border-bottom: 1px solid var(--border-color); padding-bottom: var(--sp-2);">📜 Riwayat Opname</h3>
      <div id="opname-history-container" style="overflow-x:auto;"></div>
    `,f.appendChild(t),v.appendChild(f),b.appendChild(v),r(),n(),TopbarComponent.render("/produksi/opname")}function r(){const b=document.getElementById("opname-form-card");if(!b)return;const v=new Date().toISOString().split("T")[0],m=new Set,f=PMCStore.lineStock;f&&typeof f=="object"&&Object.keys(f).forEach(g=>m.add(g)),(Array.isArray(PMCStore.schedules)?PMCStore.schedules:[]).forEach(g=>{g.line&&m.add(g.line)}),(typeof PMCStore.getLinePerSku=="function"?PMCStore.getLinePerSku():[]).forEach(g=>{g.line&&m.add(g.line)});const w=[...m].sort();b.innerHTML=`
      <h3 style="margin-bottom:var(--sp-3); border-bottom: 1px solid var(--border-color); padding-bottom: var(--sp-2);">
      Input Opname Baru
      </h3>

      <div class="form-group" style="margin-bottom:var(--sp-3);">
        <label class="form-label">Tanggal Opname</label>
        <input type="date" id="opname-date" class="form-input" value="${v}">
      </div>

      <div style="display:flex; gap:var(--sp-3); margin-bottom:var(--sp-3);">
        <div class="form-group" style="flex:1;">
          <label class="form-label">Line Produksi</label>
          <select id="opname-line" class="form-input">
            <option value="">-- Pilih Line --</option>
            ${w.map(g=>`<option value="${g}" ${S===g?"selected":""}>${g}</option>`).join("")}
          </select>
        </div>
        <div class="form-group" style="flex:1;">
          <label class="form-label">Tipe Opname</label>
          <select id="opname-type" class="form-input">
            <option value="DAILY" ${B==="DAILY"?"selected":""}>Harian</option>
            <option value="WEEKLY" ${B==="WEEKLY"?"selected":""}>Mingguan</option>
            <option value="MONTHLY" ${B==="MONTHLY"?"selected":""}>Bulanan</option>
          </select>
        </div>
      </div>

      <div class="form-group" style="margin-bottom:var(--sp-3);">
        <label class="form-label">Diperiksa Oleh</label>
        <input type="text" id="opname-checked-by" class="form-input" placeholder="Nama pemeriksa...">
      </div>

      <div id="opname-conversion-container"></div>
      <div id="opname-materials-container" style="margin-bottom:var(--sp-4);">
        ${S?"":'<div style="padding:var(--sp-4); text-align:center; color:var(--text-muted); font-style:italic;">Pilih Line terlebih dahulu untuk memuat data material.</div>'}
      </div>

      <button id="btn-save-opname" class="btn btn-primary" style="width:100%; font-weight:bold;" ${S?"":"disabled"}>
        Simpan Opname & Sinkronkan Stok
      </button>
    `,document.getElementById("opname-line").addEventListener("change",g=>{S=g.target.value,S&&k(S)}),document.getElementById("opname-type").addEventListener("change",g=>{B=g.target.value}),S&&k(S),document.getElementById("btn-save-opname").addEventListener("click",d)}function k(b){const v=PMCStore.lineStock,m=v&&typeof v=="object"?v[b]||{}:{};T=Object.keys(m).map(f=>({materialName:f,qtyBook:parseFloat(String(m[f].pcs||"0")),qtyPhysical:parseFloat(String(m[f].pcs||"0"))})),I="",y=!0,c=!1,s=[{kg:"",sachet:""}],o=[{pcs:""}],h(),p(),document.getElementById("btn-save-opname").disabled=!1}function h(){const b=document.getElementById("opname-conversion-container");if(!b)return;if(T.length===0){b.innerHTML="";return}let v='<option value="">-- Kosong (Tidak pakai konversi) --</option>';T.forEach(t=>{v+=`<option value="${t.materialName}" ${I===t.materialName?"selected":""}>${t.materialName}</option>`});let m="";s.forEach((t,w)=>{m+=`
        <tr>
          <td style="text-align:center;">${w+1}</td>
          <td><input type="number" step="any" class="form-input conv-kg" data-idx="${w}" value="${t.kg}" placeholder="Contoh: 2.5"></td>
          <td><input type="number" step="any" class="form-input conv-sachet" data-idx="${w}" value="${t.sachet}" placeholder="Contoh: 5"></td>
          <td style="text-align:right; font-weight:bold; font-size:1.1em;" class="conv-hasil" id="conv-hasil-${w}">0</td>
          <td style="text-align:center;">
             <button class="btn-icon sm btn-ghost btn-conv-del" data-idx="${w}" ${s.length===1?"disabled":""} title="Hapus Baris">✕</button>
          </td>
        </tr>
      `});let f="";o.forEach((t,w)=>{f+=`
        <tr>
          <td style="text-align:center;">${w+1}</td>
          <td><input type="number" step="any" class="form-input conv-utuh-pcs" data-idx="${w}" value="${t.pcs}" placeholder="Contoh: 50"></td>
          <td style="text-align:center;">
             <button class="btn-icon sm btn-ghost btn-utuh-del" data-idx="${w}" ${o.length===1?"disabled":""} title="Hapus Baris">✕</button>
          </td>
        </tr>
      `}),b.innerHTML=`
      <div class="card" style="margin-bottom:var(--sp-4); border:1px dashed rgba(108, 92, 231, 0.4); background:rgba(108, 92, 231, 0.02); box-shadow:none;">
        <h4 style="font-size:0.95rem; margin-bottom:var(--sp-3); display:flex; align-items:center; gap:8px;">
          <span style="font-size:1.2em;"></span> Alat Bantu Perhitungan Fisik Stok
        </h4>
        <div class="form-group" style="margin-bottom:var(--sp-3);">
          <label class="form-label">Material Pilihan</label>
          <select id="conv-material-select" class="form-input" style="max-width:500px;">
            ${v}
          </select>
        </div>

        ${I?`
        <div style="margin-bottom:var(--sp-4); display:flex; gap:var(--sp-4); align-items:center; padding:var(--sp-2); background:rgba(255,255,255,0.03); border-radius:var(--radius-sm); width:fit-content;">
          <span style="font-size:0.85rem; color:var(--text-secondary); font-weight:bold;">Mode Hitung:</span>
          <label style="display:flex; align-items:center; gap:var(--sp-2); cursor:pointer;">
            <input type="checkbox" id="cb-sisa" ${y?"checked":""} style="width:18px;height:18px;accent-color:var(--primary);">
            <strong style="color:var(--text-primary);">Totalan / Konversi Sisa</strong>
          </label>
          <label style="display:flex; align-items:center; gap:var(--sp-2); cursor:pointer;">
            <input type="checkbox" id="cb-utuh" ${c?"checked":""} style="width:18px;height:18px;accent-color:var(--success);">
            <strong style="color:var(--text-primary);">Totalan Utuh (Pcs)</strong>
          </label>
        </div>
        `:""}
        
        <div id="conv-calc-area" style="${I?"display:block;":"display:none;"}">
          <div style="display:flex; flex-direction:column; gap:var(--sp-4); margin-bottom:var(--sp-4);">
            
            <!-- FORM SISA -->
            <div style="${y?"display:block;":"display:none;"} background:var(--bg-main); padding:var(--sp-3); border-radius:var(--radius-md); border:1px solid rgba(108, 92, 231, 0.2);">
              <h5 style="margin-bottom:var(--sp-2); border-bottom:1px solid var(--border-color); padding-bottom:var(--sp-2);">Tabel Sisa</h5>
              <div style="margin-bottom:var(--sp-2); padding:var(--sp-2) var(--sp-3); background:#fff; border-radius:var(--radius-sm); font-size:0.8rem; color:var(--text-secondary);" id="conv-kamus-info"></div>
              
              <div style="width:100%; overflow-x:auto; margin-bottom:var(--sp-3);">
                <table class="data-table" style="font-size:0.8rem; width:100%; min-width:350px;">
                  <thead>
                     <tr>
                       <th style="width:30px; text-align:center;">#</th>
                       <th>Jumlah Berat (kg)</th>
                       <th>Jumlah Roll / Box</th>
                       <th style="text-align:right;">Hasil (Pcs)</th>
                       <th style="width:40px; text-align:center;">Del</th>
                     </tr>
                  </thead>
                  <tbody>${m}</tbody>
                  <tfoot>
                     <tr>
                       <td colspan="3" style="text-align:right; font-weight:bold;">Total Sisa:</td>
                       <td id="conv-total-hasil" style="text-align:right; font-weight:bold; color:var(--primary-color);">0</td>
                       <td></td>
                     </tr>
                  </tfoot>
                </table>
              </div>
              <button class="btn btn-secondary btn-sm" id="btn-conv-add" style="width:100%;"> Tambah Baris Sisa</button>
            </div>

            <!-- FORM UTUH -->
            <div style="${c?"display:block;":"display:none;"} background:var(--bg-main); padding:var(--sp-3); border-radius:var(--radius-md); border:1px solid rgba(16, 185, 129, 0.2);">
              <h5 style="margin-bottom:var(--sp-2); border-bottom:1px solid var(--border-color); padding-bottom:var(--sp-2);">Tabel Utuh</h5>
              <div style="width:100%; overflow-x:auto; margin-bottom:var(--sp-3);">
                <table class="data-table" style="font-size:0.8rem; width:100%; min-width:200px;">
                  <thead>
                     <tr>
                       <th style="width:30px; text-align:center;">#</th>
                       <th>Jumlah Utuh (Pcs / Roll)</th>
                       <th style="width:40px; text-align:center;">Del</th>
                     </tr>
                  </thead>
                  <tbody>${f}</tbody>
                  <tfoot>
                     <tr>
                       <td style="text-align:right; font-weight:bold;">Total Utuh:</td>
                       <td id="utuh-total-hasil" style="text-align:left; font-weight:bold; color:var(--success-color);">0</td>
                       <td></td>
                     </tr>
                  </tfoot>
                </table>
              </div>
              <button class="btn btn-secondary btn-sm" id="btn-utuh-add" style="width:100%;"> Tambah Baris Utuh</button>
            </div>

          </div>
          
          <div style="display:flex; flex-direction:column; gap:var(--sp-3); padding-top:var(--sp-3); border-top:2px dashed var(--border-color);">
             <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="badge badge-error" style="font-size:1.1rem; padding:8px 16px;">GRAND TOTAL FISIK (SISA + UTUH):</span>
                <span id="grand-total-hasil" style="font-size:1.5rem; font-weight:900; color:var(--text-primary);">0</span>
             </div>
             <button class="btn btn-primary" id="btn-grand-apply" style="padding:12px; font-weight:bold; font-size:1.05rem;">
               Terapkan Sub-Total Ke Kolom Stok Fisik Bawah
             </button>
          </div>
        </div>
      </div>
    `;const i=document.getElementById("conv-material-select");if(i&&i.addEventListener("change",t=>{I=t.target.value,s=[{kg:"",sachet:""}],o=[{pcs:""}],h()}),I){document.getElementById("cb-sisa").addEventListener("change",M=>{y=M.target.checked,h()}),document.getElementById("cb-utuh").addEventListener("change",M=>{c=M.target.checked,h()});const t=P.find(M=>M.materialName===I),w=document.getElementById("conv-kamus-info");w&&(t?w.innerHTML=`Berat Utuh = ${t.beratRollUtuh!=null?parseFloat(t.beratRollUtuh):"-"}kg &nbsp;|&nbsp; Berat Core = ${t.beratCore!=null?parseFloat(t.beratCore):"-"}kg`:w.innerHTML='<span style="color:var(--danger-color);">⚠️ Material ini belum ada di Kamus Opname. Sisa tidak bisa dihitung.</span>');const C=M=>{if(!t||!y)return 0;const O=s[M],j=O.kg.toString().trim(),R=O.sachet.toString().trim(),J=j===""?0:parseFloat(j),W=R===""?0:parseFloat(R);if(isNaN(J)||isNaN(W)){const X=document.getElementById(`conv-hasil-${M}`);return X&&(X.textContent="0"),0}const G=parseFloat(t.beratRollUtuh)||1,K=parseFloat(t.beratCore)||0;let Q=(J-W*K)/G;Q=Math.max(0,Q);const ee=Number(Q.toFixed(2)),U=document.getElementById(`conv-hasil-${M}`);return U&&(U.textContent=ee.toLocaleString("id-ID",{maximumFractionDigits:2})),ee},g=()=>{let M=0;y&&s.forEach((G,K)=>{M+=C(K)});const O=document.getElementById("conv-total-hasil");O&&(O.textContent=M.toLocaleString("id-ID",{maximumFractionDigits:2}));let j=0;c&&o.forEach(G=>{const K=G.pcs.toString().trim()===""?0:parseFloat(G.pcs);isNaN(K)||(j+=K)});const R=document.getElementById("utuh-total-hasil");R&&(R.textContent=j.toLocaleString("id-ID",{maximumFractionDigits:2}));const J=M+j,W=document.getElementById("grand-total-hasil");return W&&(W.textContent=J.toLocaleString("id-ID",{maximumFractionDigits:2})+" Pcs"),J};b.querySelectorAll(".conv-kg, .conv-sachet").forEach(M=>{M.addEventListener("input",g),M.addEventListener("change",O=>{const j=parseInt(O.target.dataset.idx);O.target.classList.contains("conv-kg")?s[j].kg=O.target.value:s[j].sachet=O.target.value})}),b.querySelectorAll(".btn-conv-del").forEach(M=>{M.addEventListener("click",O=>{const j=parseInt(O.currentTarget.dataset.idx);s.splice(j,1),h()})});const L=document.getElementById("btn-conv-add");L&&L.addEventListener("click",()=>{s.push({kg:"",sachet:""}),h()}),b.querySelectorAll(".conv-utuh-pcs").forEach(M=>{M.addEventListener("input",g),M.addEventListener("change",O=>{const j=parseInt(O.target.dataset.idx);o[j].pcs=O.target.value})}),b.querySelectorAll(".btn-utuh-del").forEach(M=>{M.addEventListener("click",O=>{const j=parseInt(O.currentTarget.dataset.idx);o.splice(j,1),h()})});const H=document.getElementById("btn-utuh-add");H&&H.addEventListener("click",()=>{o.push({pcs:""}),h()});const A=document.getElementById("btn-grand-apply");A&&A.addEventListener("click",()=>{const M=g(),O=T.findIndex(j=>j.materialName===I);if(O!==-1){T[O].qtyPhysical=M;let j="";if(y&&s.length>0){const J=s.map((W,G)=>{const K=W.kg.toString().trim()||"0",Q=W.sachet.toString().trim()||"0",ee=document.getElementById(`conv-hasil-${G}`),U=ee?ee.textContent:"?";return`Baris${G+1}: ${K}kg, ${Q}roll = ${U}pcs`});j+=`[SISA] ${J.join(" | ")}`}if(c&&o.length>0){const J=o.map((W,G)=>{const K=W.pcs.toString().trim()||"0";return`Baris${G+1}: ${K}pcs`});j&&(j+=" ++ "),j+=`[UTUH] ${J.join(" | ")}`}j+=` => TOTAL: ${M}`,T[O].calculatorNotes=j;const R=document.querySelector(`.opname-physical-input[data-idx="${O}"]`);R&&(R.value=M,R.dispatchEvent(new Event("input",{bubbles:!0}))),ToastComponent.show(`Berhasil memasukkan total ${M.toLocaleString("id-ID",{maximumFractionDigits:2})} pcs ke Stok Fisik tabel bawah!`,"success")}}),g()}}function p(){const b=document.getElementById("opname-materials-container");if(!b)return;if(T.length===0){b.innerHTML='<div style="padding:var(--sp-4); text-align:center; color:var(--text-muted); font-style:italic;">Tidak ada stok material di line ini.</div>';return}let v=`
      <div style="margin-bottom:var(--sp-2);"><strong>Material di Line ${S}:</strong></div>
      <table class="data-table" style="font-size:0.85rem;">
        <thead>
          <tr>
            <th>Material</th>
            <th style="text-align:right; width:100px;">Stok Buku</th>
            <th style="text-align:right; width:120px;">Stok Fisik</th>
            <th style="text-align:right; width:100px;">Selisih</th>
          </tr>
        </thead>
        <tbody>
    `;T.forEach((m,f)=>{const i=m.qtyPhysical-m.qtyBook,t=i>0?"color:#00e676;":i<0?"color:#ff3d71;":"color:var(--text-muted);",w=i>0?`+${i.toLocaleString("id-ID")}`:i.toLocaleString("id-ID");v+=`
        <tr>
          <td style="font-weight:600;">${m.materialName}</td>
          <td style="text-align:right; font-family:monospace;">${m.qtyBook.toLocaleString("id-ID")}</td>
          <td style="text-align:right;">
            <input type="number" class="form-input opname-physical-input" data-idx="${f}" value="${m.qtyPhysical}" style="width:100px; text-align:right; padding:4px 8px; font-size:0.85rem;">
          </td>
          <td style="text-align:right; font-weight:bold; ${t}" id="delta-${f}">${w}</td>
        </tr>
      `}),v+="</tbody></table>",b.innerHTML=v,b.querySelectorAll(".opname-physical-input").forEach(m=>{m.addEventListener("input",f=>{const i=parseInt(f.target.getAttribute("data-idx"),10),t=parseFloat(f.target.value)||0;T[i].qtyPhysical=t;const w=t-T[i].qtyBook,C=document.getElementById(`delta-${i}`);C&&(C.textContent=w>0?`+${w.toLocaleString("id-ID")}`:w.toLocaleString("id-ID"),C.style.color=w>0?"#00e676":w<0?"#ff3d71":"var(--text-muted)")})})}async function d(){const b=document.getElementById("opname-date").value,v=S,m=B,f=document.getElementById("opname-checked-by").value;if(!b||!v){ToastComponent.show("Pilih tanggal dan line terlebih dahulu.","warning");return}if(T.length===0){ToastComponent.show("Tidak ada material untuk diopname.","warning");return}const i=document.getElementById("btn-save-opname");i.disabled=!0,i.textContent="Menyimpan...";const t={date:b,type:m,line:v,checkedBy:f||void 0,items:T.map(C=>({materialName:C.materialName,qtyBook:C.qtyBook,qtyPhysical:C.qtyPhysical,calculatorNotes:C.calculatorNotes||null}))},w=await PMCStore.saveLineOpname(t);i.disabled=!1,i.textContent="💾 Simpan Opname & Sinkronkan Stok",w.success?(ToastComponent.show(`Opname ${m} berhasil disimpan! Stok line telah disinkronkan.`,"success"),k(v),n()):ToastComponent.show("Gagal: "+w.message,"danger")}function x(){const b=document.getElementById("opname-history-container");if(!b)return;if(e.length===0){b.innerHTML='<div style="padding:var(--sp-4); text-align:center; color:var(--text-muted); font-style:italic;">Belum ada riwayat opname.</div>';return}let v=`
      <table class="data-table" style="font-size:0.85rem;">
        <thead>
          <tr>
            <th>Tanggal</th>
            <th>Tipe</th>
            <th>Line</th>
            <th>Diperiksa</th>
            <th>Items</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
    `;e.forEach(m=>{const f=m.date?m.date.split("T")[0]:"-",i=m.type==="DAILY"?"Harian":m.type==="WEEKLY"?"📆 Mingguan":"🗓️ Bulanan",t=m.type==="DAILY"?"badge-accent":m.type==="WEEKLY"?"badge-warning":"badge-success",w=m.items?m.items.length:0,C=m.items?m.items.some(g=>Math.abs(parseFloat(g.delta))>1e-4):!1;v+=`
        <tr>
          <td>${f}</td>
          <td><span class="badge ${t}">${i}</span></td>
          <td><span class="badge badge-accent">${m.line}</span></td>
          <td>${m.checkedBy||"-"}</td>
          <td>${w} material ${C?"":""}</td>
          <td>
            <button class="btn btn-sm btn-secondary view-opname-btn" data-opname-id="${m.id}" data-items='${JSON.stringify(m.items||[])}' style="font-size:12px; padding:4px 8px;">Detail</button>
          </td>
        </tr>
      `}),v+="</tbody></table>",b.innerHTML=v,b.querySelectorAll(".view-opname-btn").forEach(m=>{m.addEventListener("click",f=>{const i=JSON.parse(f.target.getAttribute("data-items")),t=f.target.getAttribute("data-opname-id");E(i,t)})})}function E(b,v){let m="";b.forEach((i,t)=>{const w=parseFloat(i.qtyBook),C=parseFloat(i.qtyPhysical),g=parseFloat(i.delta),L=g>0?"color:#00e676;":g<0?"color:#ff3d71;":"",H=i.calculatorNotes&&i.calculatorNotes.trim();m+=`<tr>
        <td>${i.materialName}</td>
        <td style="text-align:right;">${w.toLocaleString("id-ID")}</td>
        <td style="text-align:right;">
          <input type="number" step="any" class="form-input edit-phys-input" data-idx="${t}" data-item-id="${i.id}" value="${C}" style="width:100px; text-align:right; font-size:0.85rem; padding:4px 6px;">
        </td>
        <td style="text-align:right; font-weight:bold; ${L}" id="edit-delta-${t}">${g>0?"+":""}${g.toLocaleString("id-ID")}</td>
        <td style="text-align:center;">
          <button class="btn btn-sm btn-primary btn-edit-save" data-idx="${t}" data-item-id="${i.id}" style="font-size:11px; padding:3px 8px;" title="Simpan koreksi untuk material ini">💾</button>
        </td>
      </tr>`,H&&(m+=`<tr>
          <td colspan="5" style="padding:4px 8px 12px 16px; border-top:none;">
            <div style="background:rgba(108,92,231,0.08); border-left:3px solid rgba(108,92,231,0.5); padding:6px 10px; border-radius:0 var(--radius-sm) var(--radius-sm) 0; font-size:0.78rem; color:var(--text-secondary);">
              <strong>Riwayat Input:</strong><br>
              ${i.calculatorNotes.replace(/\[SISA\]/g,'<span style="color:#6c5ce7;font-weight:bold;">[SISA]</span>').replace(/\[UTUH\]/g,'<span style="color:#10b981;font-weight:bold;">[UTUH]</span>').replace(/\[EDIT/g,'<br><span style="color:#ff6b6b;font-weight:bold;">[EDIT</span>').replace(/=>/g,"→")}
            </div>
          </td>
        </tr>`)});const f=`
      <div id="opname-detail-modal" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.85); display:flex; align-items:center; justify-content:center; z-index:10000;">
        <div style="background:#1a1d2e; padding:var(--sp-5); border-radius:var(--radius-lg); width:90%; max-width:750px; max-height:80vh; overflow-y:auto; border:1px solid rgba(255,255,255,0.1);">
          <h3 style="margin-bottom:var(--sp-3);">Detail Opname (Audit)</h3>
          <table class="data-table" style="margin-bottom:var(--sp-4); font-size:0.85rem;">
            <thead><tr><th>Material</th><th style="text-align:right;">Buku</th><th style="text-align:right;">Fisik</th><th style="text-align:right;">Selisih</th><th style="width:50px; text-align:center;">Edit</th></tr></thead>
            <tbody>${m}</tbody>
          </table>
          <div class="form-group" style="margin-bottom:var(--sp-3);">
            <label class="form-label" style="font-size:0.8rem;">Nama Editor / Auditor (untuk catatan koreksi)</label>
            <input class="form-input" id="edit-auditor-name" placeholder="Contoh: Pak Budi" style="max-width:300px;">
          </div>
          <p style="font-size:0.75rem; color:var(--text-muted); margin-bottom:var(--sp-3);"> Ubah angka Fisik lalu klik 💾 untuk menyimpan koreksi. Perubahan akan langsung tersinkronisasi ke stok Line.</p>
          <button id="close-opname-modal" class="btn btn-secondary" style="width:100%;">Tutup</button>
        </div>
      </div>
    `;document.body.insertAdjacentHTML("beforeend",f),document.querySelectorAll(".edit-phys-input").forEach(i=>{i.addEventListener("input",t=>{const w=parseInt(t.target.dataset.idx),C=parseFloat(t.target.value)||0,g=parseFloat(b[w].qtyBook),L=C-g,H=document.getElementById(`edit-delta-${w}`);H&&(H.textContent=(L>0?"+":"")+L.toLocaleString("id-ID"),H.style.color=L>0?"#00e676":L<0?"#ff3d71":"var(--text-muted)")})}),document.querySelectorAll(".btn-edit-save").forEach(i=>{i.addEventListener("click",async t=>{const w=parseInt(t.currentTarget.dataset.idx),C=t.currentTarget.dataset.itemId,g=document.querySelector(`.edit-phys-input[data-idx="${w}"]`),L=parseFloat(g.value),H=document.getElementById("edit-auditor-name").value.trim()||"Auditor";if(isNaN(L)){ToastComponent.show("Angka fisik tidak valid.","warning");return}t.currentTarget.disabled=!0,t.currentTarget.textContent="⏳";const A=await PMCStore.updateOpnameItem(v,C,L,H);A.success?(ToastComponent.show(`✅ Koreksi berhasil disimpan untuk ${b[w].materialName}!`,"success"),t.currentTarget.textContent="✔️",n()):(ToastComponent.show("Gagal: "+(A.message||"Unknown error"),"danger"),t.currentTarget.disabled=!1,t.currentTarget.textContent="💾")})}),document.getElementById("close-opname-modal").addEventListener("click",()=>{document.getElementById("opname-detail-modal").remove()})}return PMCStore.on("linePerSkuChanged",()=>{window.location.hash==="#/produksi/opname"&&!S&&r()}),PMCStore.on("stockChanged",()=>{window.location.hash==="#/produksi/opname"&&!S&&r()}),PMCStore.on("layoutChanged",()=>{window.location.hash==="#/produksi/opname"&&!S&&r()}),PMCStore.on("scheduleChanged",()=>{window.location.hash==="#/produksi/opname"&&!S&&r()}),{render:a}})();window.ProduksiOpnamePage=Et;const Ct=(()=>{let e=[],S="",B="",T="DAILY",P=[],I=[],y="",c=!0,s=!1,o=[{kg:"",sachet:""}],n=[{pcs:""}],l="utuh";async function a(){e=await PMCStore.getTransitOpnames({blockId:S||void 0}),m()}async function r(){try{const f=await PMCStore.safeFetch(`${PMCStore.API_BASE}/master/kamus-opname`);f.ok&&(I=await f.json())}catch(f){console.warn("Gagal memuat kamus opname",f)}}function k(){if(window.location.hash!=="#/transit/opname")return;I.length===0&&r(),ChartWrapper.destroyAll();const f=document.getElementById("page-content");f.innerHTML="";const i=document.createElement("div");i.className="page-enter";const t=document.createElement("div");t.className="page-header",t.innerHTML=`
      <div>
        <h2 class="page-title">Opname Stok Transit (Blok)</h2>
        <p class="page-subtitle">Pemeriksaan fisik stok di area transit. Selisih akan otomatis tercatat sebagai mutasi penyesuaian (ADJUST).</p>
      </div>
    `,i.appendChild(t);const w=document.createElement("div");w.style.display="grid",w.style.gridTemplateColumns="1.3fr 1fr",w.style.gap="var(--sp-6)",w.style.alignItems="start";const C=document.createElement("div");C.className="card",C.id="opname-form-card",w.appendChild(C);const g=document.createElement("div");g.className="card",g.innerHTML=`
      <h3 style="margin-bottom:var(--sp-3); border-bottom: 1px solid var(--border-color); padding-bottom: var(--sp-2);">📜 Riwayat Opname</h3>
      <div id="opname-history-container" style="overflow-x:auto;"></div>
    `,w.appendChild(g),i.appendChild(w),f.appendChild(i),h(),a(),TopbarComponent.render("/transit/opname")}function h(){const f=document.getElementById("opname-form-card");if(!f)return;const i=new Date().toISOString().split("T")[0],t=PMCStore.transitInfoCache||{blocks:[]};let w='<option value="">-- Pilih Blok --</option>';t.blocks.forEach(g=>{w+=`<option value="${g.id}" ${S===g.id?"selected":""}>Blok ${g.blockCode}</option>`});let C='<option value="">-- Pilih Baris --</option>';if(S){const g=t.blocks.find(L=>L.id===S);g&&g.rows.forEach(L=>{(L.qty>0||L.pcs>0||L.material)&&(C+=`<option value="${L.id}" ${B===L.id?"selected":""}>Baris ${L.rowNumber} (${L.material||"Kosong"})</option>`)})}f.innerHTML=`
      <h3 style="margin-bottom:var(--sp-3); border-bottom: 1px solid var(--border-color); padding-bottom: var(--sp-2);">
        Input Opname Baru
      </h3>

      <div class="form-group" style="margin-bottom:var(--sp-3);">
        <label class="form-label">Tanggal Opname</label>
        <input type="date" id="opname-date" class="form-input" value="${i}">
      </div>

      <div style="display:flex; gap:var(--sp-3); margin-bottom:var(--sp-3);">
        <div class="form-group" style="flex:1;">
          <label class="form-label">Blok</label>
          <select id="opname-block" class="form-input">
            ${w}
          </select>
        </div>
        <div class="form-group" style="flex:1;">
          <label class="form-label">Baris</label>
          <select id="opname-row" class="form-input" ${S?"":"disabled"}>
            ${C}
          </select>
        </div>
      </div>

      <div style="display:flex; gap:var(--sp-3); margin-bottom:var(--sp-3);">
        <div class="form-group" style="flex:1;">
          <label class="form-label">Tipe Opname</label>
          <select id="opname-type" class="form-input">
            <option value="DAILY" ${T==="DAILY"?"selected":""}>Harian</option>
            <option value="WEEKLY" ${T==="WEEKLY"?"selected":""}>Mingguan</option>
            <option value="MONTHLY" ${T==="MONTHLY"?"selected":""}>Bulanan</option>
          </select>
        </div>
        <div class="form-group" style="flex:1;">
          <label class="form-label">Diperiksa Oleh</label>
          <input type="text" id="opname-checked-by" class="form-input" placeholder="Nama pemeriksa...">
        </div>
      </div>

      <div id="opname-conversion-container"></div>
      <div id="opname-materials-container" style="margin-bottom:var(--sp-4);">
        ${B?"":'<div style="padding:var(--sp-4); text-align:center; color:var(--text-muted); font-style:italic;">Pilih Baris terlebih dahulu untuk memuat data material.</div>'}
      </div>

      <button id="btn-save-opname" class="btn btn-primary" style="width:100%; font-weight:bold;" ${B?"":"disabled"}>
        Simpan Opname & Sinkronkan Stok
      </button>
    `,document.getElementById("opname-block").addEventListener("change",g=>{S=g.target.value,B="",h()}),document.getElementById("opname-row").addEventListener("change",g=>{B=g.target.value,B?p():h()}),document.getElementById("opname-type").addEventListener("change",g=>{T=g.target.value}),B&&p(),document.getElementById("btn-save-opname").addEventListener("click",v)}function p(){const f=PMCStore.transitInfoCache,i=f==null?void 0:f.blocks.find(w=>w.id===S),t=i==null?void 0:i.rows.find(w=>w.id===B);if(P=[],t&&t.contents&&t.contents.length>0){const w={};t.contents.forEach(C=>{C.material&&(w[C.material]=!0)}),Object.keys(w).forEach(C=>{const g=C===t.material;P.push({materialName:C,qtyBook:g?parseFloat(String(t.pcs||"0")):0,qtyPhysical:g?parseFloat(String(t.pcs||"0")):0})})}else t&&t.material&&P.push({materialName:t.material,qtyBook:parseFloat(String(t.pcs||"0")),qtyPhysical:parseFloat(String(t.pcs||"0"))});y="",c=!0,s=!1,l="utuh",o=[{kg:"",roll:""}],n=[{pcs:""}],d(),b(),document.getElementById("btn-save-opname").disabled=!1}function d(){const f=document.getElementById("opname-conversion-container");if(!f)return;if(P.length===0){f.innerHTML="";return}let i='<option value="">-- Kosong (Tidak pakai konversi) --</option>';P.forEach(G=>{i+=`<option value="${G.materialName}" ${y===G.materialName?"selected":""}>${G.materialName}</option>`});const t=l==="utuh",w=t?"flex:1;padding:10px;border-radius:var(--radius-md);font-weight:700;font-size:var(--fs-sm);cursor:pointer;transition:all 0.2s;border:2px solid var(--success);background:rgba(0,224,163,0.15);color:var(--success);":"flex:1;padding:10px;border-radius:var(--radius-md);font-weight:700;font-size:var(--fs-sm);cursor:pointer;transition:all 0.2s;border:2px solid transparent;background:rgba(0,224,163,0.05);color:var(--text-muted);",C=t?"flex:1;padding:10px;border-radius:var(--radius-md);font-weight:700;font-size:var(--fs-sm);cursor:pointer;transition:all 0.2s;border:2px solid transparent;background:rgba(245,158,11,0.05);color:var(--text-muted);":"flex:1;padding:10px;border-radius:var(--radius-md);font-weight:700;font-size:var(--fs-sm);cursor:pointer;transition:all 0.2s;border:2px solid var(--warning);background:rgba(245,158,11,0.15);color:var(--warning);";let g="";o.forEach((G,K)=>{g+=`
        <tr>
          <td style="text-align:center;">${K+1}</td>
          <td><input type="number" step="any" class="form-input conv-kg" data-idx="${K}" value="${G.kg}" placeholder="Contoh: 2.5"></td>
          <td><input type="number" step="any" class="form-input conv-roll" data-idx="${K}" value="${G.roll}" placeholder="Contoh: 5"></td>
          <td style="text-align:right; font-weight:bold; font-size:1.1em;" class="conv-hasil" id="conv-hasil-${K}">0</td>
          <td style="text-align:center;">
             <button class="btn-icon sm btn-ghost btn-conv-del" data-idx="${K}" ${o.length===1?"disabled":""} title="Hapus Baris">✕</button>
          </td>
        </tr>
      `});let L="";n.forEach((G,K)=>{L+=`
        <tr>
          <td style="text-align:center;">${K+1}</td>
          <td><input type="number" step="any" class="form-input conv-utuh-pcs" data-idx="${K}" value="${G.pcs}" placeholder="Contoh: 50"></td>
          <td style="text-align:center;">
             <button class="btn-icon sm btn-ghost btn-utuh-del" data-idx="${K}" ${n.length===1?"disabled":""} title="Hapus Baris">✕</button>
          </td>
        </tr>
      `}),f.innerHTML=`
      <div class="card" style="margin-bottom:var(--sp-4); border:1px dashed rgba(108, 92, 231, 0.4); background:rgba(108, 92, 231, 0.02); box-shadow:none;">
        <h4 style="font-size:0.95rem; margin-bottom:var(--sp-3); display:flex; align-items:center; gap:8px;">
          <span style="font-size:1.2em;"></span> Alat Bantu Perhitungan Fisik Stok
        </h4>
        <div class="form-group" style="margin-bottom:var(--sp-3);">
          <label class="form-label">Material Pilihan</label>
          <select id="conv-material-select" class="form-input" style="max-width:500px;">
            ${i}
          </select>
        </div>

        ${y?`
        <div class="form-group" style="margin-bottom:var(--sp-3);">
          <label class="form-label">Kondisi Material</label>
          <div style="display:flex; gap:8px;">
            <button type="button" id="btn-cond-utuh" style="${w}">Utuh (Ada Barcode)</button>
            <button type="button" id="btn-cond-sisa" style="${C}">Sisa (Tanpa Barcode)</button>
          </div>
        </div>
        `:""}
        
        <div id="conv-calc-area" style="${y?"display:block;":"display:none;"}">

           ${y&&l==="utuh"?`
           <div style="border:1px solid rgba(0,224,163,0.2); border-radius:var(--radius-md); padding:var(--sp-4); background:rgba(0,224,163,0.03); margin-bottom:var(--sp-3);">
             <h4 style="margin-bottom:var(--sp-3); color:var(--success); display:flex; align-items:center; gap:8px; font-size:0.95rem;">🔍 Scan Barcode Palet Utuh</h4>
             <div class="form-group" style="margin-bottom:var(--sp-3);">
               <label class="form-label">No Barcode (Scan)</label>
               <input type="text" id="conv-barcode-input" class="form-input" placeholder="Scan barcode dari transit..." autocomplete="off" autofocus style="letter-spacing:2px; font-family:monospace;">
             </div>
             <div class="form-group" style="margin-bottom:var(--sp-3);">
               <label class="form-label">Qty PCS Aktual</label>
               <input type="number" id="conv-barcode-qty" class="form-input" placeholder="Otomatis terisi..." readonly style="background:rgba(0,0,0,0.15); color:var(--text-muted);">
               <div id="conv-barcode-info" style="margin-top:6px; font-size:0.82rem; color:var(--text-muted); font-style:italic;">Menunggu scan barcode...</div>
             </div>
             <div style="display:flex; gap:var(--sp-3);">
               <button id="btn-barcode-add" class="btn btn-secondary" style="flex:1;" disabled>➕ Tambah ke Daftar</button>
               <button id="btn-barcode-clear" class="btn" style="background:rgba(255,59,71,0.1); color:var(--danger); border:1px solid var(--danger); flex:0;">🗑️</button>
             </div>
             <div id="conv-barcode-list" style="margin-top:var(--sp-3);"></div>
             <div style="margin-top:var(--sp-3); padding-top:var(--sp-3); border-top:1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center;">
               <span style="font-size:0.9rem;">Total Barcode Terhitung: <strong id="conv-barcode-count">0</strong> palet | <strong id="conv-barcode-total-pcs">0</strong> Pcs</span>
               <button id="btn-conv-apply" class="btn btn-primary" disabled>Terapkan ke Qty Fisik</button>
             </div>
           </div>
           `:""}

           ${y&&l==="sisa"?`
           <div style="display:flex; flex-direction:column; gap:var(--sp-4);">
              <div class="calc-section">
                <h5 style="margin-bottom:var(--sp-2); display:flex; justify-content:space-between; align-items:center;">
                  <span style="color:var(--primary);">Bagian Sisa</span>
                  <button id="btn-conv-add" class="btn-icon sm btn-ghost" title="Tambah Baris">+ Baris</button>
                </h5>
                <div style="margin-bottom:var(--sp-2); padding:var(--sp-2) var(--sp-3); background:#fff; border-radius:var(--radius-sm); font-size:0.8rem; color:var(--text-secondary);" id="conv-kamus-info"></div>
                <table class="data-table" style="font-size:0.85rem; margin-bottom:var(--sp-2);">
                  <thead>
                    <tr><th style="width:40px;">No</th><th>Berat (Kg)</th><th>Jumlah Roll / Box</th><th style="text-align:right;">Pcs</th><th style="width:40px;"></th></tr>
                  </thead>
                  <tbody id="conv-tbody">${g}</tbody>
                  <tfoot>
                    <tr><td colspan="3" style="text-align:right; font-weight:bold;">Total Pcs Sisa:</td><td style="text-align:right; font-weight:bold; color:var(--primary); font-size:1.1em;" id="conv-total-sisa">0</td><td></td></tr>
                  </tfoot>
                </table>
              </div>

              <div class="calc-section">
                <h5 style="margin-bottom:var(--sp-2); display:flex; justify-content:space-between; align-items:center;">
                  <span style="color:var(--success);">Bagian Utuh (Pcs)</span>
                  <button id="btn-utuh-add" class="btn-icon sm btn-ghost" title="Tambah Baris">+ Baris</button>
                </h5>
                <table class="data-table" style="font-size:0.85rem; margin-bottom:var(--sp-2);">
                  <thead>
                    <tr><th style="width:40px;">No</th><th>Jumlah Pcs</th><th style="width:40px;"></th></tr>
                  </thead>
                  <tbody id="utuh-tbody">${L}</tbody>
                  <tfoot>
                    <tr><td colspan="1" style="text-align:right; font-weight:bold;">Total Pcs Utuh:</td><td style="text-align:center; font-weight:bold; color:var(--success); font-size:1.1em;" id="conv-total-utuh">0</td><td></td></tr>
                  </tfoot>
                </table>
              </div>
           </div>

           <div style="margin-top:var(--sp-4); text-align:right;">
             <div style="font-size:1.2rem; margin-bottom:var(--sp-3);">
               Total Keseluruhan (Sisa + Utuh): <strong style="color:var(--text-primary); font-size:1.4em;" id="conv-grand-total">0</strong> <small>Pcs</small>
             </div>
             <button id="btn-conv-apply" class="btn btn-secondary">
               Bawa Hasil Keseluruhan ke Input Physical Qty
             </button>
           </div>
           `:""}
      </div>
    `;const H=document.getElementById("conv-material-select");H&&H.addEventListener("change",G=>{y=G.target.value,d(),setTimeout(x,50)});const A=document.getElementById("btn-cond-utuh"),M=document.getElementById("btn-cond-sisa");if(A&&A.addEventListener("click",()=>{l="utuh",o=[{kg:"",roll:""}],n=[{pcs:""}],d()}),M&&M.addEventListener("click",()=>{l="sisa",o=[{kg:"",roll:""}],n=[{pcs:""}],d()}),l==="utuh"&&y){let $=function(){const D=u.reduce((N,F)=>N+F.pcs,0);if(_.textContent=u.length,Z.textContent=D.toLocaleString(),te.disabled=u.length===0,u.length===0){X.innerHTML="";return}X.innerHTML=`
          <table class="data-table" style="font-size:0.82rem;">
            <thead><tr><th>#</th><th>Barcode</th><th style="text-align:right;">Pcs</th><th></th></tr></thead>
            <tbody>
              ${u.map((N,F)=>`
                <tr>
                  <td>${F+1}</td>
                  <td style="font-family:monospace;">${N.barcode}</td>
                  <td style="text-align:right; font-weight:bold;">${N.pcs.toLocaleString()}</td>
                  <td style="text-align:center;"><button class="btn-icon sm btn-ghost btn-rm-bc" data-i="${F}">✕</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>`,X.querySelectorAll(".btn-rm-bc").forEach(N=>{N.addEventListener("click",F=>{u.splice(parseInt(F.currentTarget.dataset.i),1),$()})})};const G=document.getElementById("conv-barcode-input"),K=document.getElementById("conv-barcode-qty"),Q=document.getElementById("conv-barcode-info"),ee=document.getElementById("btn-barcode-add"),U=document.getElementById("btn-barcode-clear"),X=document.getElementById("conv-barcode-list"),_=document.getElementById("conv-barcode-count"),Z=document.getElementById("conv-barcode-total-pcs"),te=document.getElementById("btn-conv-apply");if(G){G.style.flex="1";const D=CameraScanner.createScanButton(G),N=document.createElement("div");N.style.cssText="display:flex; gap:8px; align-items:stretch; width:100%;",G.parentNode.insertBefore(N,G),N.appendChild(G),N.appendChild(D)}let u=[];G&&(G.addEventListener("keydown",async D=>{if(D.key!=="Enter")return;const N=G.value.trim();if(N){if(u.find(F=>F.barcode===N)){Q.textContent="⚠️ Barcode sudah discan!",Q.style.color="var(--warning)";return}Q.textContent="Mencari data barcode...",Q.style.color="var(--text-muted)",K.value="",ee.disabled=!0;try{const F=PMCStore.transitInfoCache;let z=null;if(F&&F.blocks){const q=F.blocks.find(Y=>Y.id===S);if(q)for(const Y of q.rows||[]){for(const V of Y.barcodes||[])if(V.barcode===N){z=V;break}if(z)break}}if(z){const q=z.material||"";if(q&&q!==y)Q.textContent=`⚠️ Barcode milik material "${q}", bukan "${y}".`,Q.style.color="var(--warning)";else{const Y=parseFloat(String(z.actualPcs||z.pcs||0));K.value=Y,Q.textContent=`✅ Ditemukan: ${z.material||y} — ${Y.toLocaleString()} Pcs`,Q.style.color="var(--success)",ee.disabled=!1,ee.dataset.bc=N,ee.dataset.pcs=Y}}else Q.textContent="❌ Barcode tidak ditemukan di blok ini.",Q.style.color="var(--danger)"}catch{Q.textContent="Error mencari barcode."}}}),ee.addEventListener("click",()=>{const D=ee.dataset.bc,N=parseFloat(ee.dataset.pcs)||0;D&&(u.push({barcode:D,pcs:N}),G.value="",K.value="",Q.textContent="Menunggu scan barcode...",Q.style.color="var(--text-muted)",ee.disabled=!0,$(),G.focus())}),U.addEventListener("click",()=>{u=[],G.value="",K.value="",Q.textContent="Menunggu scan barcode...",Q.style.color="var(--text-muted)",$()}),te.addEventListener("click",()=>{const D=u.reduce((F,z)=>F+z.pcs,0),N=P.findIndex(F=>F.materialName===y);if(N!==-1){P[N].qtyPhysical=D;const F=u.map((z,q)=>`BC${q+1}:${z.barcode}=${z.pcs}pcs`).join(" | ");P[N].calculatorNotes=`UTUH-BARCODE[ ${F} ] => TOTAL:${D}`,b(),ToastComponent.show(`${u.length} barcode diterapkan: ${D.toLocaleString()} Pcs`)}}),setTimeout(()=>G.focus(),50))}const O=document.getElementById("cb-sisa");O&&O.addEventListener("change",G=>{c=G.target.checked,d(),setTimeout(x,50)});const j=document.getElementById("cb-utuh");j&&j.addEventListener("change",G=>{s=G.target.checked,d(),setTimeout(x,50)}),document.querySelectorAll(".conv-kg, .conv-roll").forEach(G=>G.addEventListener("input",K=>{const Q=K.target.dataset.idx;K.target.classList.contains("conv-kg")&&(o[Q].kg=K.target.value),K.target.classList.contains("conv-roll")&&(o[Q].roll=K.target.value),x()})),document.querySelectorAll(".conv-utuh-pcs").forEach(G=>G.addEventListener("input",K=>{const Q=K.target.dataset.idx;n[Q].pcs=K.target.value,x()})),document.querySelectorAll(".btn-conv-del").forEach(G=>G.addEventListener("click",K=>{const Q=K.currentTarget.dataset.idx;o.splice(Q,1),d(),setTimeout(x,50)})),document.querySelectorAll(".btn-utuh-del").forEach(G=>G.addEventListener("click",K=>{const Q=K.currentTarget.dataset.idx;n.splice(Q,1),d(),setTimeout(x,50)}));const R=document.getElementById("btn-conv-add");R&&R.addEventListener("click",()=>{o.push({kg:"",roll:""}),d(),setTimeout(x,50)});const J=document.getElementById("btn-utuh-add");J&&J.addEventListener("click",()=>{n.push({pcs:""}),d(),setTimeout(x,50)});const W=document.getElementById("btn-conv-apply");W&&W.addEventListener("click",E),y&&setTimeout(x,50)}function x(){if(!y)return;const f=I.find(A=>A.materialName===y);let i=0;if(c){const A=document.getElementById("conv-kamus-info");A&&(f?A.innerHTML=`Berat Utuh = ${f.beratRollUtuh!=null?parseFloat(f.beratRollUtuh):"-"}kg &nbsp;|&nbsp; Berat Core = ${f.beratCore!=null?parseFloat(f.beratCore):"-"}kg`:A.innerHTML='<span style="color:var(--danger);">⚠️ Material ini belum ada di Kamus Opname. Sisa tidak bisa dihitung.</span>'),o.forEach((M,O)=>{let j=parseFloat(M.kg)||0,R=parseFloat(M.roll)||0,J=0;if(f){const G=parseFloat(f.beratRollUtuh)||1,K=parseFloat(f.beratCore)||0;let Q=(j-R*K)/G;Q=Math.max(0,Q),J=Number(Q.toFixed(2))}const W=document.getElementById(`conv-hasil-${O}`);W&&(W.textContent=J.toLocaleString("id-ID",{maximumFractionDigits:2})),i+=J})}let t=0;s&&n.forEach(A=>{t+=parseFloat(A.pcs)||0});const w=i+t,C=document.getElementById("conv-total-sisa");C&&(C.textContent=i.toLocaleString("id-ID",{maximumFractionDigits:2}));const g=document.getElementById("conv-total-utuh");g&&(g.textContent=t.toLocaleString("id-ID",{maximumFractionDigits:2}));const L=document.getElementById("conv-grand-total");L&&(L.textContent=w.toLocaleString("id-ID",{maximumFractionDigits:2}),L.dataset.value=w);const H=P.find(A=>A.materialName===y);if(H){let A=[];if(c&&i>0){let M=[];o.forEach((O,j)=>{var R;(O.kg||O.roll)&&M.push(`Baris ${j+1}: ${O.kg||"0"}kg + ${O.roll||"0"}rl => ${((R=document.getElementById(`conv-hasil-${j}`))==null?void 0:R.textContent)||0}pcs`)}),M.length&&A.push("SISA[ "+M.join(" | ")+" ]")}if(s&&t>0){let M=[];n.forEach((O,j)=>{O.pcs&&M.push(`Baris ${j+1}: ${O.pcs}pcs`)}),M.length&&A.push("UTUH[ "+M.join(" | ")+" ]")}H._rawCalcNotes=A.join(" /// ")}}function E(){if(!y)return;const f=document.getElementById("conv-grand-total");if(!f)return;const i=parseFloat(f.dataset.value)||0,t=P.findIndex(w=>w.materialName===y);if(t!==-1){P[t].qtyPhysical=i,P[t]._rawCalcNotes&&(P[t].calculatorNotes=P[t]._rawCalcNotes),b(),ToastComponent.show(`Hasil Konversi ${i} Pcs diterapkan ke ${y}`);const w=(t+1)%P.length;y=P[w].materialName,o=[{kg:"",sachet:""}],n=[{pcs:""}],d()}}function b(){const f=document.getElementById("opname-materials-container");if(!f)return;if(P.length===0){f.innerHTML='<div style="padding:var(--sp-4); text-align:center; color:var(--text-muted); font-style:italic;">Baris ini tidak memiliki stok tercatat.</div>';return}let i="";P.forEach((t,w)=>{const C=t.qtyPhysical-t.qtyBook;let g="var(--text-primary)";C>0&&(g="var(--success)"),C<0&&(g="var(--danger)"),i+=`
        <tr>
          <td>${t.materialName}</td>
          <td style="text-align:right;">${t.qtyBook.toLocaleString()}</td>
          <td>
            <input type="number" class="form-input op-phys" data-idx="${w}" value="${t.qtyPhysical}" style="width:100px; text-align:right;">
          </td>
          <td style="text-align:right; font-weight:bold; color:${g};">
            ${C>0?"+":""}${C.toLocaleString()}
          </td>
          <td style="text-align:center;">
             <span title="${t.calculatorNotes||"Hitung manual tanpa kalkulator"}" style="cursor:help; font-size:1.2em; opacity:${t.calculatorNotes?"1":"0.2"}">📝</span>
          </td>
        </tr>
      `}),f.innerHTML=`
      <table class="data-table">
        <thead>
          <tr>
            <th>Material</th>
            <th style="text-align:right; width:120px;">Qty System (Pcs)</th>
            <th style="width:120px;">Qty Fisik (Pcs)</th>
            <th style="text-align:right; width:100px;">Selisih</th>
            <th style="width:60px;">Notes</th>
          </tr>
        </thead>
        <tbody>
          ${i}
        </tbody>
      </table>
    `,document.querySelectorAll(".op-phys").forEach(t=>{t.addEventListener("change",w=>{const C=w.target.dataset.idx;P[C].qtyPhysical=parseFloat(w.target.value)||0,P[C].calculatorNotes=null,b()})})}async function v(){if(!S||!B){ToastComponent.show("Pilih Blok dan Baris terlebih dahulu.","error");return}const f=document.getElementById("opname-date").value,i=document.getElementById("opname-checked-by").value,t={date:f,type:T,blockId:S,checkedBy:i,items:P.map(w=>({blockRowId:B,materialName:w.materialName,qtyBook:w.qtyBook,qtyPhysical:w.qtyPhysical,calculatorNotes:w.calculatorNotes||null}))};try{const w=await PMCStore.saveTransitOpname(t);w.success?(ToastComponent.show(w.message),PMCStore.logAuditActivity&&PMCStore.logAuditActivity("TRANSIT",`Koreksi Stok / Opname di Blok ${S} (Oleh: ${i})`,{type:T,itemsCount:P.length}),S="",B="",P=[],h(),a()):ToastComponent.show(w.message,"error")}catch{ToastComponent.show("Terjadi kesalahan","error")}}function m(){const f=document.getElementById("opname-history-container");if(!f)return;if(e.length===0){f.innerHTML='<div style="padding:var(--sp-4); text-align:center; color:var(--text-muted); font-style:italic;">Belum ada riwayat opname.</div>';return}let i="";e.forEach(t=>{var C,g,L;let w="";t.items&&(w=`
          <table class="data-table" style="font-size:0.85rem; margin-top:var(--sp-2);">
            <thead>
              <tr>
                <th>Material</th>
                <th style="text-align:right;">Sistem</th>
                <th style="text-align:right;">Fisik</th>
                <th style="text-align:right;">Selisih</th>
                <th style="text-align:center;">Audit</th>
              </tr>
            </thead>
            <tbody>
              ${t.items.map(H=>{const A=parseFloat(String(H.delta));let M="var(--text-primary)";return A>0&&(M="var(--success)"),A<0&&(M="var(--danger)"),`
                  <tr>
                    <td>${H.materialName}</td>
                    <td style="text-align:right;">${parseFloat(String(H.qtyBook)).toLocaleString()}</td>
                    <td style="text-align:right; font-weight:bold;">
                       <span class="view-qty" id="txt-qty-${H.id}">${parseFloat(String(H.qtyPhysical)).toLocaleString()}</span>
                       <input type="number" class="form-input edit-qty" id="inp-qty-${H.id}" value="${parseFloat(String(H.qtyPhysical))}" style="display:none; width:80px; padding:2px; font-size:0.85rem;">
                    </td>
                    <td style="text-align:right; font-weight:bold; color:${M};">
                      ${A>0?"+":""}${A.toLocaleString()}
                    </td>
                    <td style="text-align:center;">
                       <button class="btn-icon sm btn-ghost" title="${H.calculatorNotes||"Hitung manual"}" style="opacity:${H.calculatorNotes?"1":"0.2"}; cursor:help;">📝</button>
                       <button class="btn-icon sm btn-ghost btn-edit-audit" data-op="${t.id}" data-it="${H.id}" title="Koreksi Fisik">✏️</button>
                       <button class="btn-icon sm btn-ghost btn-save-audit" data-op="${t.id}" data-it="${H.id}" title="Simpan Koreksi" style="display:none;">💾</button>
                       <button class="btn-icon sm btn-ghost btn-cancel-audit" data-it="${H.id}" title="Batal Koreksi" style="display:none; color:var(--danger);">✕</button>
                    </td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        `),i+=`
        <div style="padding:var(--sp-3); border:1px solid var(--border-color); border-radius:var(--radius-md); margin-bottom:var(--sp-3); background:var(--surface-color);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--sp-2);">
            <div>
              <strong style="color:var(--text-primary); font-size:1.1rem;">📅 ${new Date(t.date).toLocaleDateString("id-ID")}</strong>
              <span class="badge badge-info" style="margin-left:var(--sp-2);">${t.type}</span>
            </div>
            <div style="text-align:right; font-size:0.85rem; color:var(--text-secondary);">
              <div>Blok ${((L=(g=(C=PMCStore.transitInfoCache)==null?void 0:C.blocks)==null?void 0:g.find(H=>H.id===t.blockId))==null?void 0:L.blockCode)||"?"}</div>
              <div>Pemeriksa: ${t.checkedBy||"-"}</div>
            </div>
          </div>
          ${w}
        </div>
      `}),f.innerHTML=i,document.querySelectorAll(".btn-edit-audit").forEach(t=>{t.addEventListener("click",w=>{const C=w.currentTarget.dataset.it;document.getElementById(`txt-qty-${C}`).style.display="none",document.getElementById(`inp-qty-${C}`).style.display="inline-block",w.currentTarget.style.display="none",document.querySelector(`.btn-save-audit[data-it="${C}"]`).style.display="inline-block",document.querySelector(`.btn-cancel-audit[data-it="${C}"]`).style.display="inline-block"})}),document.querySelectorAll(".btn-cancel-audit").forEach(t=>{t.addEventListener("click",w=>{const C=w.currentTarget.dataset.it;document.getElementById(`txt-qty-${C}`).style.display="inline-block",document.getElementById(`inp-qty-${C}`).style.display="none",w.currentTarget.style.display="none",document.querySelector(`.btn-save-audit[data-it="${C}"]`).style.display="none",document.querySelector(`.btn-edit-audit[data-it="${C}"]`).style.display="inline-block"})}),document.querySelectorAll(".btn-save-audit").forEach(t=>{t.addEventListener("click",async w=>{const C=w.currentTarget.dataset.it,g=w.currentTarget.dataset.op,L=parseFloat(document.getElementById(`inp-qty-${C}`).value),H=prompt("Masukkan nama Auditor untuk mencatat koreksi:","");if(H)try{const A=await PMCStore.updateTransitOpnameItem(g,C,L,H);A.success?(ToastComponent.show(A.message),a()):ToastComponent.show(A.message,"error")}catch{ToastComponent.show("Error update opname","error")}})})}return{render:k}})();window.TransitOpnamePage=Ct;const Tt=(()=>{let e=!1;async function S(){if(e)return;e=!0;const P=document.getElementById("anomaly-tbody");P&&(P.innerHTML='<tr><td colspan="6" style="text-align:center; padding:20px;"><div class="spinner"></div> Memuat data anomali...</td></tr>');try{const y=await(await fetch(`${PMCStore.API_BASE}/anomaly/unscanned-transit?hours=3`)).json();if(y.success)B(y.data);else throw new Error(y.message)}catch(I){P&&(P.innerHTML=`<tr><td colspan="6" style="text-align:center; padding:20px; color:var(--danger-color);">Gagal memuat data: ${I.message}</td></tr>`),ToastComponent.show("Gagal memuat laporan anomali","error")}finally{e=!1}}function B(P){const I=document.getElementById("anomaly-tbody");if(!I)return;if(!P||P.length===0){I.innerHTML='<tr><td colspan="6" style="text-align:center; padding:20px; color:var(--success-color); font-weight:bold;">Tidak ada anomali lupa scan saat ini. Semua data tersinkronisasi.</td></tr>';return}let y="";P.forEach(c=>{const s=c.status==="Lupa Scan",o=s?"var(--danger-color)":"var(--warning-color)",n=s?"🚨":"⏳",l=s?"background: rgba(239, 68, 68, 0.05);":"",a=new Date(c.timeInTransit).toLocaleString("id-ID",{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"short"});y+=`
        <tr style="${l}">
          <td style="font-family:monospace; font-weight:bold; color:var(--accent-color);">${c.barcode}</td>
          <td style="font-weight:600;">${c.materialName}</td>
          <td>
            <div style="font-weight:600;">Shift ${c.shift||"-"}</div>
            <div style="font-size:0.85rem; color:var(--text-secondary);">${a}</div>
          </td>
          <td><span style="font-weight:bold; color:${c.waitingHours>4?"var(--danger-color)":"inherit"};">${c.waitingHours} Jam</span></td>
          <td style="text-align:center;">
            ${c.bppQtyDeducted>0?`<span style="color:var(--success-color); font-weight:bold;">Aktif (${c.bppQtyDeducted} pcs)</span>`:'<span style="color:var(--text-secondary);">Idle (0 pcs)</span>'}
          </td>
          <td>
            <div style="display:inline-flex; align-items:center; gap:8px; padding:4px 12px; border-radius:20px; background:rgba(0,0,0,0.2); border:1px solid ${o}40;">
              <span>${n}</span>
              <span style="color:${o}; font-weight:bold; font-size:0.9rem;">${c.status}</span>
            </div>
          </td>
        </tr>
      `}),I.innerHTML=y}function T(){if(window.location.hash!=="#/transit/anomaly")return;window.ChartWrapper&&window.ChartWrapper.destroyAll();const P=document.getElementById("page-content");P.innerHTML=`
      <div class="page-content">
        <div class="page-header" style="display:flex; justify-content:space-between; align-items:center; background: linear-gradient(135deg, rgba(239, 68, 68, 0.15) 0%, rgba(20, 20, 40, 0) 100%); padding: var(--sp-6); border-radius: var(--radius-lg); border: 1px solid rgba(239, 68, 68, 0.2); margin-bottom: var(--sp-6); box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
          <div>
            <h2 class="page-title" style="font-size:2rem; font-weight:800; background: linear-gradient(to right, #f87171, #fca5a5); -webkit-background-clip: text; -webkit-text-fill-color: transparent; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5)); margin-bottom: 8px;">Laporan Anomali Transit</h2>
            <p class="page-subtitle" style="color:var(--text-secondary); max-width:700px; line-height:1.5;">Deteksi pintar material yang tertahan di Transit melebihi batas waktu (3 Jam), disilangkan dengan data Hasil Produksi (BPP) untuk mencegah salah deteksi akibat mesin mati (trouble).</p>
          </div>
          <div>
            <button id="btn-refresh-anomaly" class="btn btn-secondary" style="display:flex; align-items:center; gap:8px;">
              <span></span> Refresh Data
            </button>
          </div>
        </div>

        <div class="glass-card" style="padding: 0; overflow:hidden;">
          <div style="padding: var(--sp-4); border-bottom: 1px solid rgba(255,255,255,0.05); display:flex; justify-content:space-between; align-items:center; background:rgba(0,0,0,0.2);">
            <h3 style="font-weight:700; font-size:1.1rem; display:flex; align-items:center; gap:8px;">
              <span style="color:var(--accent-color);"></span> Detail Potensi Lupa Scan
            </h3>
            <div style="font-size:0.85rem; color:var(--text-secondary);">
              <span style="display:inline-block; width:10px; height:10px; border-radius:50%; background:var(--danger-color); margin-right:4px;"></span> Lupa Scan (Ada Produksi)
              <span style="display:inline-block; width:10px; height:10px; border-radius:50%; background:var(--warning-color); margin-left:12px; margin-right:4px;"></span> Idle / Trouble (Tidak Ada Produksi)
            </div>
          </div>
          <div class="table-container" style="margin:0; padding:0;">
            <table class="data-table" style="width:100%; min-width:800px;">
              <thead style="background: rgba(255,255,255,0.02);">
                <tr>
                  <th style="padding:16px;">Barcode Palet</th>
                  <th style="padding:16px;">Nama Material</th>
                  <th style="padding:16px;">Shift Kejadian & Waktu</th>
                  <th style="padding:16px;">Lama Menunggu</th>
                  <th style="padding:16px; text-align:center;">Status BPP Line (Hari Ini)</th>
                  <th style="padding:16px;">Kesimpulan Sistem</th>
                </tr>
              </thead>
              <tbody id="anomaly-tbody">
                <tr><td colspan="6" style="text-align:center; padding:20px;">Menyiapkan data...</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `,document.getElementById("btn-refresh-anomaly").addEventListener("click",S),S()}return{render:T}})();window.TransitAnomalyReportPage=Tt;const Lt=(()=>{let e={lines:[],rows:[]};async function S(){const c=document.getElementById("filter-start-date").value,s=document.getElementById("filter-end-date").value,o=document.getElementById("filter-area").value,n=document.getElementById("btn-load-recap");n.disabled=!0,n.innerHTML='<span style="opacity:0.7;">⏳ Memuat...</span>';const l=document.getElementById("recap-table-wrap");l.innerHTML=`
      <div style="padding:40px; text-align:center; color:var(--text-muted);">
        <div style="font-size:2rem; margin-bottom:12px;"></div>
        <div>Sedang memuat data rekap opname...</div>
      </div>`;try{e=await PMCStore.getOpnameRecap({startDate:c,endDate:s,area:o})||{lines:[],rows:[]}}catch{e={lines:[],rows:[]}}T(),n.disabled=!1,n.innerHTML="🔄 Tampilkan"}function B(){if(window.location.hash!=="#/opname-recap")return;const c=document.getElementById("page-content");c.innerHTML="";const s=document.createElement("div");s.className="page-enter";const o=document.createElement("div");o.className="page-header",o.innerHTML=`
      <div>
        <h2 class="page-title">Hasil Rekap Opname</h2>
        <p class="page-subtitle">Laporan rekap stock check per material — Line Produksi &amp; Gudang Transit.</p>
      </div>
    `,s.appendChild(o);const n=new Set,l=PMCStore.lineStock;l&&typeof l=="object"&&Object.keys(l).forEach(x=>n.add(x));const a=[...n].sort(),r=document.createElement("div");r.className="card",r.style.marginBottom="var(--sp-4)",r.innerHTML=`
      <div style="display:flex; flex-wrap:wrap; gap:var(--sp-3); align-items:flex-end;">
        <div class="form-group" style="flex:1; min-width:140px;">
          <label class="form-label">📅 Tanggal Mulai</label>
          <input type="date" id="filter-start-date" class="form-input">
        </div>
        <div class="form-group" style="flex:1; min-width:140px;">
          <label class="form-label">📅 Tanggal Akhir</label>
          <input type="date" id="filter-end-date" class="form-input">
        </div>
        <div class="form-group" style="flex:1; min-width:160px;">
          <label class="form-label">🏭 Filter Area</label>
          <select id="filter-area" class="form-input">
            <option value="ALL">Semua Area (Line + Transit)</option>
            <option value="ALL_LINES">Semua Line Produksi</option>
            <option value="TRANSIT">Hanya Transit</option>
            ${a.map(x=>`<option value="${x}">Hanya Line ${x}</option>`).join("")}
          </select>
        </div>
        <div style="display:flex; gap:var(--sp-2); padding-bottom:2px;">
          <button id="btn-load-recap" class="btn btn-primary" style="font-weight:700;">🔄 Tampilkan</button>
          <button id="btn-export-excel" class="btn btn-success" style="font-weight:700;">📊 Excel</button>
          <button id="btn-export-pdf" class="btn" style="background:linear-gradient(135deg,#e74c3c,#c0392b); color:white; font-weight:700;">📄 PDF</button>
        </div>
      </div>
    `,s.appendChild(r);const k=document.createElement("div");k.id="recap-summary",k.style.cssText="display:flex; gap:var(--sp-3); margin-bottom:var(--sp-4); flex-wrap:wrap;",s.appendChild(k);const h=document.createElement("div");h.className="card",h.style.cssText="padding:0; overflow:hidden;";const p=document.createElement("div");p.id="recap-table-wrap",p.style.cssText="overflow-x:auto; max-height:72vh; overflow-y:auto;",p.innerHTML=`
      <div style="padding:40px; text-align:center; color:var(--text-muted);">
        <div style="font-size:2.5rem; margin-bottom:12px;">📋</div>
        <div>Klik <strong>"Tampilkan"</strong> untuk memuat rekap opname.</div>
      </div>`,h.appendChild(p),s.appendChild(h),c.appendChild(s),document.getElementById("btn-load-recap").addEventListener("click",S),document.getElementById("btn-export-excel").addEventListener("click",I),document.getElementById("btn-export-pdf").addEventListener("click",y);const d=new Date().toISOString().split("T")[0];document.getElementById("filter-start-date").value=d,document.getElementById("filter-end-date").value=d,S(),TopbarComponent.render("Hasil Rekap Opname")}function T(){const c=document.getElementById("recap-table-wrap");if(!c)return;const{lines:s,rows:o}=e,n=document.getElementById("recap-summary");if(n){const v=o.length,m=o.filter(t=>t.selisih>0).length,f=o.filter(t=>t.selisih<0).length,i=o.filter(t=>t.selisih===0).length;n.innerHTML=`
        ${P("📦","Total Material",v,"var(--primary)")}
        ${P("✅","Stok Sesuai",i,"var(--success)")}
        ${P("⬆️","Lebih Fisik",m,"#f39c12")}
        ${P("⬇️","Kurang Fisik",f,"var(--danger)")}
      `}if(!o||o.length===0){c.innerHTML=`
        <div style="padding:60px; text-align:center; color:var(--text-muted);">
          <div style="font-size:2.5rem; margin-bottom:12px;">🔍</div>
          <div>Tidak ada data opname pada periode yang dipilih.</div>
        </div>`;return}let l="";s.forEach(v=>{l+=`<th style="text-align:right; background:rgba(108,92,231,0.12); min-width:90px; border-right:1px solid var(--border-color);">Line ${v}</th>`});let a="";o.forEach((v,m)=>{const f=v.selisih>0?"color:#f39c12; font-weight:bold;":v.selisih<0?"color:var(--danger); font-weight:bold;":"color:var(--text-muted);",i=(v.selisih>0?"+":"")+v.selisih.toLocaleString("id-ID"),t=m%2===0?"":"background:rgba(255,255,255,0.02);";let w="";s.forEach(g=>{const L=v.lineValues[g]||{qtyBook:0,qtyPhysical:0},H=L.qtyPhysical.toLocaleString("id-ID"),A=L.qtyPhysical!==L.qtyBook?L.qtyPhysical>L.qtyBook?"color:#f39c12;":"color:var(--danger);":"";w+=`<td style="text-align:right; font-family:monospace; ${A} border-right:1px solid var(--border-color);">${L.qtyPhysical>0?H:'<span style="opacity:0.3;">-</span>'}</td>`});const C=v.transit.qtyPhysical!==v.transit.qtyBook?v.transit.qtyPhysical>v.transit.qtyBook?"color:#f39c12;":"color:var(--danger);":"";a+=`
        <tr style="${t}">
          <td style="font-family:monospace; font-size:0.78rem; color:var(--text-secondary); white-space:nowrap;">${v.oracleCode||"-"}</td>
          <td style="font-weight:600; min-width:200px;">${v.materialName}</td>
          <td style="text-align:center;"><span class="badge badge-accent" style="font-size:0.75rem;">${v.uom}</span></td>
          ${w}
          <td style="text-align:right; font-family:monospace; ${C} border-right:1px solid var(--border-color);">${v.transit.qtyPhysical>0?v.transit.qtyPhysical.toLocaleString("id-ID"):'<span style="opacity:0.3;">-</span>'}</td>
          <td style="text-align:right; font-family:monospace; font-weight:bold;">${v.totalBook.toLocaleString("id-ID")}</td>
          <td style="text-align:right; font-family:monospace; font-weight:bold;">${v.totalPhysical.toLocaleString("id-ID")}</td>
          <td style="text-align:right; ${f}">${i}</td>
        </tr>`});const r=o.reduce((v,m)=>v+m.totalBook,0),k=o.reduce((v,m)=>v+m.totalPhysical,0),h=k-r,p=h>0?"color:#f39c12;":h<0?"color:var(--danger);":"";let d="";s.forEach(v=>{const m=o.reduce((f,i)=>{var t;return f+(((t=i.lineValues[v])==null?void 0:t.qtyPhysical)||0)},0);d+=`<td style="text-align:right; font-weight:bold; font-family:monospace; border-right:1px solid var(--border-color);">${m.toLocaleString("id-ID")}</td>`});const x=o.reduce((v,m)=>v+m.transit.qtyPhysical,0),E="background:rgba(108,92,231,0.12); font-weight:bold;";let b="";if(e.notOpnamed&&e.notOpnamed.length>0){let v="";e.notOpnamed.forEach(m=>{v+=`
          <tr>
            <td style="font-family:monospace; font-size:0.78rem; color:var(--text-secondary); white-space:nowrap;">${m.oracleCode||"-"}</td>
            <td style="font-weight:600;">${m.materialName}</td>
            <td style="text-align:center;"><span class="badge badge-accent" style="font-size:0.75rem;">${m.uom}</span></td>
            <td style="text-align:right; font-family:monospace; color:var(--danger); font-weight:bold;">${m.lastKnownBook.toLocaleString("id-ID")}</td>
          </tr>`}),b=`
        <div style="margin-top:var(--sp-4); padding:var(--sp-3); border-radius:var(--radius-lg); background:rgba(231,76,60,0.05); border:1px solid rgba(231,76,60,0.2);">
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:12px;">
            <div style="font-size:1.5rem;">⚠️</div>
            <div>
              <h3 style="color:var(--danger); margin:0;">Material Belum Ter-Opname (${e.notOpnamed.length})</h3>
              <div style="font-size:0.8rem; color:var(--text-muted);">Material di bawah ini tercatat memiliki stok buku di sistem namun belum dilakukan opname pada periode ini.</div>
            </div>
          </div>
          <table class="data-table" style="font-size:0.83rem; width:100%; border-collapse:collapse; background:var(--bg-card);">
            <thead>
              <tr style="background:rgba(231,76,60,0.1);">
                <th style="text-align:left;">Kode Oracle</th>
                <th style="text-align:left;">Nama Material</th>
                <th style="text-align:center;">UOM</th>
                <th style="text-align:right;">Stok Buku Terakhir</th>
              </tr>
            </thead>
            <tbody>${v}</tbody>
          </table>
        </div>
      `}c.innerHTML=`
      <table class="data-table" id="recap-table" style="font-size:0.83rem; width:100%; border-collapse:collapse;">
        <thead style="position:sticky; top:0; z-index:10; background:var(--bg-card);">
          <tr>
            <th style="min-width:120px; text-align:left;">Kode Oracle</th>
            <th style="min-width:200px; text-align:left;">Nama Material</th>
            <th style="text-align:center;">UOM</th>
            ${l}
            <th style="text-align:right; background:rgba(16,185,129,0.12); min-width:90px; border-right:1px solid var(--border-color);">Transit</th>
            <th style="text-align:right; min-width:90px;">Total Buku</th>
            <th style="text-align:right; min-width:90px;">Total Aktual</th>
            <th style="text-align:right; min-width:80px;">Selisih</th>
          </tr>
        </thead>
        <tbody>${a}</tbody>
        <tfoot>
          <tr style="${E}">
            <td colspan="3" style="font-weight:bold; padding:8px 12px;">Grand Total (${o.length} material)</td>
            ${d}
            <td style="text-align:right; font-family:monospace; border-right:1px solid var(--border-color);">${x.toLocaleString("id-ID")}</td>
            <td style="text-align:right; font-family:monospace;">${r.toLocaleString("id-ID")}</td>
            <td style="text-align:right; font-family:monospace;">${k.toLocaleString("id-ID")}</td>
            <td style="text-align:right; ${p}">${(h>0?"+":"")+h.toLocaleString("id-ID")}</td>
          </tr>
        </tfoot>
      </table>
      ${b}
    `}function P(c,s,o,n){return`
      <div style="flex:1; min-width:130px; background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:var(--sp-3) var(--sp-4); display:flex; flex-direction:column; gap:4px;">
        <div style="font-size:1.4rem;">${c}</div>
        <div style="font-size:0.78rem; color:var(--text-muted);">${s}</div>
        <div style="font-size:1.6rem; font-weight:900; color:${n};">${o}</div>
      </div>`}function I(){const{lines:c,rows:s}=e;if(!s||s.length===0){ToastComponent.show("Tidak ada data untuk diexport","warning");return}const o=s.map(n=>{const l={"Kode Oracle":n.oracleCode||"-","Nama Material":n.materialName,UOM:n.uom};return c.forEach(a=>{const r=n.lineValues[a]||{qtyBook:0,qtyPhysical:0};l[`Line ${a} - Buku`]=r.qtyBook,l[`Line ${a} - Fisik`]=r.qtyPhysical}),l["Transit - Buku"]=n.transit.qtyBook,l["Transit - Fisik"]=n.transit.qtyPhysical,l["Total Stok Buku"]=n.totalBook,l["Total Stok Aktual"]=n.totalPhysical,l.Selisih=n.selisih,l});try{const n=XLSX.utils.json_to_sheet(o),l=XLSX.utils.book_new();XLSX.utils.book_append_sheet(l,n,"Rekap Opname");const a=document.getElementById("filter-start-date").value,r=document.getElementById("filter-end-date").value;XLSX.writeFile(l,`Rekap_Opname_${a}_sd_${r}.xlsx`),ToastComponent.show("Export Excel berhasil!","success")}catch(n){console.error(n),ToastComponent.show("Gagal export Excel.","danger")}}function y(){const{lines:c,rows:s}=e;if(!s||s.length===0){ToastComponent.show("Tidak ada data untuk diexport","warning");return}try{if(typeof window.jspdf>"u"||!window.jspdf.jsPDF){ToastComponent.show("Library PDF belum termuat. Coba muat ulang halaman.","danger");return}const o=new window.jspdf.jsPDF({orientation:"landscape",unit:"mm",format:"a3"}),n=document.getElementById("filter-start-date").value||"-",l=document.getElementById("filter-end-date").value||"-",a=document.getElementById("filter-area"),r=a.options[a.selectedIndex].text;o.setFontSize(16),o.setFont("helvetica","bold"),o.text("Laporan Rekap Opname",14,18),o.setFontSize(9),o.setFont("helvetica","normal"),o.text(`Periode : ${n} s/d ${l}`,14,25),o.text(`Area    : ${r}`,14,30),o.text(`Dicetak : ${new Date().toLocaleString("id-ID")}`,14,35);const k=[],h=[];c.forEach(b=>{k.push({content:`Line ${b}`,colSpan:2,styles:{halign:"center",fillColor:[108,92,231]}}),h.push({content:"Buku",styles:{halign:"right",fontSize:7,fillColor:[80,70,160]}}),h.push({content:"Fisik",styles:{halign:"right",fontSize:7,fillColor:[80,70,160]}})});const p=[[{content:"Kode Oracle",rowSpan:2,styles:{valign:"middle"}},{content:"Nama Material",rowSpan:2,styles:{valign:"middle"}},{content:"UOM",rowSpan:2,styles:{halign:"center",valign:"middle"}},...k,{content:"Transit",colSpan:2,styles:{halign:"center",fillColor:[16,185,129]}},{content:"Total Buku",rowSpan:2,styles:{halign:"right",valign:"middle"}},{content:"Total Aktual",rowSpan:2,styles:{halign:"right",valign:"middle"}},{content:"Selisih",rowSpan:2,styles:{halign:"right",valign:"middle"}}],[...h,{content:"Buku",styles:{halign:"right",fontSize:7,fillColor:[10,140,100]}},{content:"Fisik",styles:{halign:"right",fontSize:7,fillColor:[10,140,100]}}]],d=s.map(b=>{const v=[b.oracleCode||"-",b.materialName,b.uom];return c.forEach(m=>{const f=b.lineValues[m]||{qtyBook:0,qtyPhysical:0};v.push(f.qtyBook>0?f.qtyBook.toLocaleString("id-ID"):"-"),v.push(f.qtyPhysical>0?f.qtyPhysical.toLocaleString("id-ID"):"-")}),v.push(b.transit.qtyBook>0?b.transit.qtyBook.toLocaleString("id-ID"):"-"),v.push(b.transit.qtyPhysical>0?b.transit.qtyPhysical.toLocaleString("id-ID"):"-"),v.push(b.totalBook.toLocaleString("id-ID")),v.push(b.totalPhysical.toLocaleString("id-ID")),v.push((b.selisih>0?"+":"")+b.selisih.toLocaleString("id-ID")),v});o.autoTable({startY:40,head:p,body:d,theme:"grid",styles:{fontSize:7.5,cellPadding:2},headStyles:{fillColor:[30,30,60],textColor:255,fontStyle:"bold"},alternateRowStyles:{fillColor:[240,240,255]},columnStyles:{0:{cellWidth:28},1:{cellWidth:40},2:{cellWidth:14,halign:"center"}},didParseCell:b=>{const v=3+c.length*2+2+3-1;if(b.section==="body"&&b.column.index===v){const m=parseFloat(String(b.cell.raw).replace(/[^0-9.-]/g,""));m<0?b.cell.styles.textColor=[231,76,60]:m>0&&(b.cell.styles.textColor=[243,156,18])}}});const x=n.replace(/-/g,""),E=l.replace(/-/g,"");o.save(`Rekap_Opname_${x}_sd_${E}.pdf`),ToastComponent.show("Export PDF berhasil!","success")}catch(o){console.error(o),ToastComponent.show("Gagal export PDF: "+o.message,"danger")}}return{render:B}})();window.OpnameRecapPage=Lt;const $t=(()=>{let e="3F2";function S(P){e=P}function B(){if(window.location.hash!==`#/external/onhand-${e.toLowerCase()}`)return;ChartWrapper.destroyAll();const P=document.getElementById("page-content");P.innerHTML="";const I=document.createElement("div");I.className="page-enter";const y=e==="3F2"?"Produksi 3IN1 (3F2)":"Gudang Packing 3IN1 (3P2)",c=document.createElement("div");c.className="page-header",c.innerHTML=`
      <div>
        <h2 class="page-title">📦 Stock On-Hand — ${y}</h2>
        <p class="page-subtitle">Penerimaan dari Transit dan Saldo Stok Aktual di area ${y}</p>
      </div>
    `,I.appendChild(c);const s=document.createElement("div");s.style.marginBottom="var(--sp-6)",I.appendChild(s),T(s);const o=document.createElement("div");o.className="card";const n=document.createElement("h3");n.style.marginBottom="var(--sp-4)",n.style.display="flex",n.style.alignItems="center",n.style.gap="8px",n.innerHTML=`<span>📊</span> Total Stok Tersedia di ${e}`,o.appendChild(n);const l=PMCStore.getExternalOnhand(e).stock,a=Object.keys(l).map(r=>({name:r,pallet:l[r].qty,pcs:l[r].pcs})).sort((r,k)=>r.name.localeCompare(k.name));if(a.length===0)o.innerHTML+='<div class="empty-state">Belum ada stok barang di area ini.</div>';else{const r=DataTableComponent.create({columns:[{key:"name",label:"Nama Material"},{key:"pallet",label:"Jumlah Pallet",align:"center",render:k=>`<span class="badge badge-accent">${k}</span>`},{key:"pcs",label:"Total Pcs / Roll",align:"right",render:k=>`<strong>${PMCStore.formatNumber(k)}</strong>`}],data:a});o.appendChild(r)}I.appendChild(o),P.appendChild(I),PMCStore.off(`${e}OnhandChanged`,B),PMCStore.on(`${e}OnhandChanged`,B),PMCStore.off("outboundPendingChanged",B),PMCStore.on("outboundPendingChanged",B),TopbarComponent.render("/external/onhand")}function T(P){const I=PMCStore.transitOutboundPending.filter(c=>c.destination===e);if(I.length===0){P.innerHTML="";return}let y=`
      <div class="card" style="border: 2px solid var(--primary-color); background: rgba(108, 92, 231, 0.05); margin-bottom: var(--sp-4);">
        <h3 style="margin-bottom:var(--sp-3);display:flex;align-items:center;gap:8px;color:var(--primary-color);">
          📥 Terdapat ${I.length} Antrean Penerimaan dari Area Transit
        </h3>
        <table class="data-table">
          <thead>
            <tr>
              <th>Waktu Pengiriman</th>
              <th>Barcode</th>
              <th>Material</th>
              <th>Qty (Pcs)</th>
              <th style="width: 200px; text-align: center;">Aksi Penerimaan</th>
            </tr>
          </thead>
          <tbody>
    `;I.forEach(c=>{y+=`
        <tr>
          <td>${c.date} ${c.time}</td>
          <td><strong>${c.barcode}</strong></td>
          <td>${c.material}</td>
          <td>${c.pcs}</td>
          <td style="text-align: center; display: flex; gap: 8px; justify-content: center;">
            <button class="btn btn-primary btn-sm accept-btn" data-id="${c.id}" style="padding: 4px 8px; font-size: 0.8rem;">Terima Barang</button>
            <button class="btn btn-danger btn-sm reject-btn" data-id="${c.id}" style="padding: 4px 8px; font-size: 0.8rem;">Tolak</button>
          </td>
        </tr>
      `}),y+=`
          </tbody>
        </table>
      </div>
    `,P.innerHTML=y,P.querySelectorAll(".accept-btn").forEach(c=>{c.addEventListener("click",async s=>{const o=s.target.getAttribute("data-id");if(confirm(`Konfirmasi penerimaan barang ke ${e}?`)){const n=await PMCStore.verifyTransitOutbound(o,"accept");ToastComponent.show(n.message,n.success?"success":"danger"),B()}})}),P.querySelectorAll(".reject-btn").forEach(c=>{c.addEventListener("click",async s=>{const o=s.target.getAttribute("data-id");if(confirm("Tolak barang ini dan kembalikan truk ke Transit?")){const n=await PMCStore.verifyTransitOutbound(o,"reject");ToastComponent.show(n.message,n.success?"success":"danger"),B()}})})}return{render:B,setDestination:S}})();window.ExternalOnhandPage=$t;const It=(()=>{async function e(){try{const T=document.getElementById("audit-tbody");T&&(T.innerHTML='<tr><td colspan="4" style="text-align:center;">Memuat data...</td></tr>');const I=await(await fetch(`${PMCStore.API_BASE}/audit?limit=200`)).json();I.success&&S(I.data)}catch(T){console.error(T),ToastComponent.show("Gagal memuat audit log","error")}}function S(T){const P=document.getElementById("audit-tbody");if(!P)return;if(!T||T.length===0){P.innerHTML='<tr><td colspan="4" style="text-align:center; padding:20px;">Belum ada catatan aktivitas.</td></tr>';return}let I="";T.forEach(y=>{const c=new Date(y.timestamp).toLocaleString("id-ID",{hour:"2-digit",minute:"2-digit",second:"2-digit",day:"2-digit",month:"short"});let s="var(--text-secondary)";y.module==="TRANSIT"?s="var(--primary)":y.module==="WAREHOUSE"&&(s="var(--warning)"),I+=`
        <tr>
          <td style="font-family:monospace; color:var(--text-muted);">${c}</td>
          <td style="font-weight:bold;">${y.user}</td>
          <td><span style="background:rgba(0,0,0,0.1); border:1px solid ${s}40; color:${s}; padding:2px 8px; border-radius:12px; font-size:0.8rem; font-weight:bold;">${y.module}</span></td>
          <td style="color:var(--text-primary); font-weight:500;">
             ${y.action}
             ${y.details?`<br><small style="color:var(--text-muted);">${y.details}</small>`:""}
          </td>
        </tr>
      `}),P.innerHTML=I}function B(){if(window.location.hash!=="#/audit")return;window.ChartWrapper&&window.ChartWrapper.destroyAll();const T=document.getElementById("page-content");T.innerHTML=`
      <div class="page-content">
        <div class="page-header" style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <h2 class="page-title">🔍 Log Aktivitas (Traceability)</h2>
            <p class="page-subtitle">Mencatat setiap aktivitas penting dalam sistem untuk keperluan audit dan keamanan.</p>
          </div>
          <div>
            <button id="btn-refresh-audit" class="btn btn-secondary">🔄 Refresh</button>
          </div>
        </div>

        <div class="card" style="padding:0; overflow:hidden;">
          <table class="data-table" style="width:100%;">
            <thead>
              <tr>
                <th style="padding:16px; width:150px;">Waktu</th>
                <th style="padding:16px; width:150px;">User</th>
                <th style="padding:16px; width:120px;">Modul</th>
                <th style="padding:16px;">Aktivitas & Detail</th>
              </tr>
            </thead>
            <tbody id="audit-tbody">
               <tr><td colspan="4" style="text-align:center;">Menyiapkan...</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,document.getElementById("btn-refresh-audit").addEventListener("click",e),e(),window.TopbarComponent&&TopbarComponent.render("/audit")}return{render:B}})();window.AuditLogPage=It;const Pt=(()=>{let e=null,S=[];function B(){const I=new Date().toISOString().split("T")[0];S=PMCStore.schedules.filter(c=>c.date===I&&(c.sh1>0||c.sh2>0||c.sh3>0))}function T(){if(window.location.hash!=="#/transit/outbound")return;B(),ChartWrapper.destroyAll();const P=document.getElementById("page-content");P.innerHTML="";const I=document.createElement("div");I.className="page-enter";const y=document.createElement("div");y.className="page-header",y.innerHTML=`
      <div>
        <h2 class="page-title">📤 Pengeluaran Area Transit (Outbound)</h2>
        <p class="page-subtitle">Pilih Line Produksi untuk mengambil material dari Area Transit</p>
      </div>
    `,I.appendChild(y);const c=document.createElement("div");c.style.display="grid",c.style.gridTemplateColumns="300px 1fr",c.style.gap="var(--sp-6)",c.style.alignItems="start";const s=document.createElement("div");s.className="card",s.innerHTML='<h3 style="margin-bottom:var(--sp-4);">⚙️ Pilih Line</h3>';const o=[...new Set(S.map(l=>l.line))].sort();if(o.length===0)s.innerHTML+='<div class="alert alert-warning">Tidak ada jadwal produksi hari ini.</div>';else{const l=document.createElement("div");l.style.display="flex",l.style.flexDirection="column",l.style.gap="var(--sp-2)",o.forEach(a=>{const r=document.createElement("button");r.className=`btn ${e===a?"btn-primary":"btn-ghost"}`,r.style.justifyContent="flex-start",r.innerHTML=`<span>🏭</span> <span>${a}</span>`,r.addEventListener("click",()=>{e=a,T()}),l.appendChild(r)}),s.appendChild(l)}c.appendChild(s);const n=document.createElement("div");if(n.className="card",n.style.minHeight="400px",!e)n.innerHTML=`
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:var(--text-muted);opacity:0.6;">
          <div style="font-size:3rem;margin-bottom:var(--sp-3);">👈</div>
          <div>Pilih Line produksi dari panel di sebelah kiri</div>
        </div>
      `;else{n.innerHTML=`<h3 style="margin-bottom:var(--sp-4);border-bottom:1px solid var(--border-color);padding-bottom:var(--sp-2);">📦 Material untuk ${e}</h3>`;const l=S.filter(k=>k.line===e),a=new Set;l.forEach(k=>{const h=PMCStore.getBOM(k.skuId);h&&h.components.forEach(p=>a.add(p.name))});const r=[...a].sort();if(r.length===0)n.innerHTML+='<div class="alert alert-info">Belum ada material yang terdaftar di BOM untuk SKU di line ini.</div>';else{const k=document.createElement("div");k.style.display="flex",k.style.flexDirection="column",k.style.gap="var(--sp-3)";const h=PMCStore.getTransitInfo();r.forEach(p=>{const d=document.createElement("div");d.style.display="flex",d.style.alignItems="center",d.style.justifyContent="space-between",d.style.padding="12px",d.style.background="var(--bg-secondary)",d.style.borderRadius="var(--radius-md)",d.style.borderLeft="4px solid var(--accent-color)";const x=h.materials[p]||0;d.innerHTML=`
            <div>
              <div style="font-weight:600;font-size:var(--fs-lg);">${p}</div>
              <div style="font-size:var(--fs-sm);color:var(--text-muted);margin-top:4px;">Stok Transit: <strong style="color:${x>0?"var(--success-color)":"var(--danger-color)"}">${x} Pallet</strong></div>
            </div>
          `;const E=document.createElement("div");E.style.display="flex",E.style.gap="var(--sp-2)",E.style.alignItems="center";const b=document.createElement("input");b.type="number",b.min="1",b.max=x.toString(),b.value="1",b.className="form-input",b.style.width="60px",b.disabled=x===0;const v=document.createElement("button");v.className="btn btn-primary",v.textContent="Ambil",v.disabled=x===0,v.addEventListener("click",async()=>{const m=parseInt(b.value)||1;if(m>x){ToastComponent.show("Jumlah ambil melebihi stok transit!","danger");return}v.disabled=!0,v.textContent="Memproses...";const f=await PMCStore.takeFromTransit(p,m,e);f.success?(ToastComponent.show(f.message,"success"),T()):(v.disabled=!1,v.textContent="Ambil",ToastComponent.show(f.message,"danger"))}),E.appendChild(b),E.appendChild(v),d.appendChild(E),k.appendChild(d)}),n.appendChild(k)}}c.appendChild(n),I.appendChild(c),P.appendChild(I),TopbarComponent.render("/transit/outbound")}return{render:T}})();window.OutboundTransitPage=Pt;const Bt=(()=>{function e(){const S=document.getElementById("page-content");S.innerHTML=`
      <div class="page-header">
        <div>
          <h2>🖨️ Cetak Barcode Kustom</h2>
          <p class="text-secondary">Buat dan cetak rentang barcode secara bebas untuk kebutuhan operasional.</p>
        </div>
      </div>
      
      <div class="card" style="max-width: 600px; margin: 0 auto; margin-top: var(--sp-4);">
        <div class="card-header">
          <h3 class="card-title">Form Cetak Barcode</h3>
        </div>
        <div class="card-body">
          <div class="form-group mb-4" style="background: rgba(108, 92, 231, 0.05); padding: var(--sp-3); border-radius: 8px; border: 1px solid rgba(108, 92, 231, 0.1);">
            <label class="form-label" style="margin-bottom: 8px; font-weight: bold;">Pilih Sumber Data Barcode:</label>
            <div style="display: flex; gap: var(--sp-4);">
              <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                <input type="radio" name="pb_source" value="warehouse" checked style="accent-color: var(--primary-color);"> 🏭 Gudang Utama
              </label>
              <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                <input type="radio" name="pb_source" value="transit" style="accent-color: var(--primary-color);"> 📦 Blok Transit
              </label>
            </div>
            <small class="text-secondary" style="font-size: 11px; margin-top: 4px; display: block;">Menentukan dari mana data material akan ditarik (autofill).</small>
          </div>

          <div style="display: flex; gap: var(--sp-4); margin-bottom: var(--sp-4);">
            <div class="form-group" style="flex: 1;">
              <label class="form-label">Mulai Barcode *</label>
              <input type="text" id="pb-start" list="pb-barcode-list" class="form-input" style="font-family: monospace; font-weight: bold; color: var(--primary-color); transition: 0.3s;" placeholder="Ketik/Pilih barcode...">
              <datalist id="pb-barcode-list"></datalist>
            </div>
            <div class="form-group" style="flex: 1;">
              <label class="form-label">Sampai Barcode</label>
              <input type="text" id="pb-end" class="form-input" style="font-family: monospace; font-weight: bold; color: var(--primary-color);" placeholder="Misal: 00005">
              <small class="text-secondary" style="font-size: 11px; margin-top: 4px; display: block;">Kosongkan jika hanya cetak 1 barcode</small>
            </div>
          </div>
          
          <div class="form-group mb-4">
            <label class="form-label">Nama Material (Otomatis/Manual)</label>
            <input type="text" id="pb-mat" class="form-input" placeholder="Contoh: KARTON ABC SUSU 12 X 10 X 30 (R3)" style="transition: background-color 0.5s;">
          </div>
          
          <div style="display: flex; gap: var(--sp-4); margin-bottom: var(--sp-4);">
            <div class="form-group" style="flex: 1;">
              <label class="form-label">MID / Nomor Batch</label>
              <input type="text" id="pb-mid" class="form-input" placeholder="MID-202604..." style="transition: background-color 0.5s;">
            </div>
            <div class="form-group" style="flex: 1;">
              <label class="form-label">QTY per Pallet</label>
              <input type="number" id="pb-qty" class="form-input" placeholder="1000" style="transition: background-color 0.5s;">
            </div>
          </div>
          
          <div class="form-group" style="margin-bottom: var(--sp-6);">
            <label class="form-label">Opsi QTY</label>
            <div style="display: flex; gap: var(--sp-4);">
              <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                <input type="radio" name="pb_qty_opt" value="show" checked> Tampilkan Angka QTY
              </label>
              <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                <input type="radio" name="pb_qty_opt" value="hide"> Kosongkan QTY
              </label>
            </div>
          </div>
          
          <button id="btn-pb-print" class="btn btn-primary w-100" style="padding: 14px; font-size: 16px; justify-content: center;">
            🖨️ Generate PDF & Cetak Barcode (6x2.8 cm)
          </button>
        </div>
      </div>
    `;const B=document.getElementById("pb-start"),T=document.getElementById("pb-mat"),P=document.getElementById("pb-mid"),I=document.getElementById("pb-qty"),y=document.getElementById("pb-barcode-list"),c=document.querySelectorAll('input[name="pb_source"]');function s(){if(!window.PMCStore)return;const o=document.querySelector('input[name="pb_source"]:checked').value;y.innerHTML="";let n=[];o==="warehouse"&&window.PMCStore.getWarehouseStock?n=window.PMCStore.getWarehouseStock().map(l=>l.barcodeStart||l.barcode):o==="transit"&&Array.isArray(window.PMCStore.transitInventory)&&(n=window.PMCStore.transitInventory.map(l=>l.barcode)),n=[...new Set(n.filter(Boolean))],n.forEach(l=>{const a=document.createElement("option");a.value=l,y.appendChild(a)})}c.forEach(o=>o.addEventListener("change",s)),setTimeout(s,100),B.addEventListener("change",()=>{const o=B.value.trim();if(!o||!window.PMCStore)return;const n=document.querySelector('input[name="pb_source"]:checked').value;let l=null;n==="transit"&&Array.isArray(window.PMCStore.transitInventory)?l=window.PMCStore.transitInventory.find(a=>a.barcode===o):n==="warehouse"&&window.PMCStore.getWarehouseStock&&(l=window.PMCStore.getWarehouseStock().find(a=>a.barcodeStart===o||a.barcode===o)),l&&(T.value=l.material||l.materialName||"",P.value=l.mid||"",I.value=l.qty||l.qtyPerPallet||"",[T,P,I].forEach(a=>{a.style.backgroundColor="var(--success-color)",a.style.color="#fff",setTimeout(()=>{a.style.backgroundColor="",a.style.color=""},500)}))}),document.getElementById("btn-pb-print").addEventListener("click",()=>{const o=B.value.trim(),n=document.getElementById("pb-end").value.trim(),l=P.value.trim(),a=I.value.trim(),r=T.value.trim(),k=document.querySelector('input[name="pb_qty_opt"]:checked').value;if(!o){alert("Kolom 'Mulai Barcode' wajib diisi!"),B.focus();return}window.BarcodePrinter&&window.BarcodePrinter.printLabel?window.BarcodePrinter.printLabel({barcodeStart:o,barcodeEnd:n||o,mid:l,qty:a,materialName:r,dateIn:new Date().toISOString(),printQty:k==="show"}):alert("Sistem printer barcode belum siap. Harap tunggu beberapa detik atau muat ulang halaman.")})}return{render:e}})();window.PrintBarcodePage=Bt;const Mt=(()=>{function e(){document.getElementById("app");const T=document.getElementById("page-content"),P=document.getElementById("sidebar"),I=document.getElementById("topbar"),y=document.getElementById("main");P&&(P.style.display="none"),I&&(I.style.display="none"),y&&(y.style.marginLeft="0",y.style.paddingTop="0"),T.innerHTML=`
      <div class="login-page-container">
        <!-- Floating Animated Background Orbs -->
        <div class="login-bg-orb orb-1"></div>
        <div class="login-bg-orb orb-2"></div>
        <div class="login-bg-orb orb-3"></div>

        <!-- Glassmorphism Card -->
        <div class="login-glass-card">
          
          <!-- Left: Animated Character Illustration (Lottie) -->
          <div class="login-illustration">
            <div class="login-lottie-container" style="display: flex; align-items: center; justify-content: center; margin: 0 auto;">
              <!-- Interactive Pure SVG 3D Robot -->
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" id="login-robot" style="width: 100%; height: 100%; max-width: 250px; filter: drop-shadow(0 20px 25px rgba(0,0,0,0.5)); display: block; margin: auto;">
                <defs>
                  <!-- 3D Gradients -->
                  <linearGradient id="body3D" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#38bdf8" />
                    <stop offset="50%" stop-color="#0284c7" />
                    <stop offset="100%" stop-color="#0c4a6e" />
                  </linearGradient>
                  <linearGradient id="glassFace" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#1e293b" />
                    <stop offset="100%" stop-color="#020617" />
                  </linearGradient>
                  <linearGradient id="hand3D" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#e0f2fe" />
                    <stop offset="100%" stop-color="#38bdf8" />
                  </linearGradient>
                  <!-- Shadows -->
                  <filter id="innerShadow">
                    <feOffset dx="0" dy="4"/>
                    <feGaussianBlur stdDeviation="5" result="offset-blur"/>
                    <feComposite operator="out" in="SourceGraphic" in2="offset-blur" result="inverse"/>
                    <feFlood flood-color="black" flood-opacity="0.7" result="color"/>
                    <feComposite operator="in" in="color" in2="inverse" result="shadow"/>
                    <feComposite operator="over" in="shadow" in2="SourceGraphic"/>
                  </filter>
                </defs>

                <!-- Antennas -->
                <line x1="50" y1="80" x2="30" y2="60" stroke="#bae6fd" stroke-width="8" stroke-linecap="round"/>
                <line x1="150" y1="80" x2="170" y2="60" stroke="#bae6fd" stroke-width="8" stroke-linecap="round"/>
                <circle cx="30" cy="60" r="12" fill="#e0f2fe">
                  <animate attributeName="r" values="12;15;12" dur="1.5s" repeatCount="indefinite" />
                </circle>
                <circle cx="170" cy="60" r="12" fill="#e0f2fe">
                  <animate attributeName="r" values="12;15;12" dur="1.5s" repeatCount="indefinite" delay="0.7s" />
                </circle>
                
                <!-- Main 3D Body -->
                <rect x="30" y="50" width="140" height="130" rx="40" fill="url(#body3D)" filter="url(#innerShadow)"/>
                
                <!-- Face Screen (Glassmorphism look) -->
                <rect x="50" y="70" width="100" height="65" rx="15" fill="url(#glassFace)" stroke="#0ea5e9" stroke-width="3"/>
                
                <!-- Eyes Group (Tracking) -->
                <g id="robot-eyes" style="transform: translate(0px, 0px); transition: transform 0.1s ease-out;">
                  <!-- Left Eye -->
                  <ellipse cx="75" cy="100" rx="10" ry="14" fill="#38bdf8">
                    <animate attributeName="ry" values="14;2;14;14;14;14" dur="4s" repeatCount="indefinite" />
                  </ellipse>
                  <circle cx="78" cy="96" r="3" fill="#ffffff" opacity="0.8"/>
                  
                  <!-- Right Eye -->
                  <ellipse cx="125" cy="100" rx="10" ry="14" fill="#38bdf8">
                    <animate attributeName="ry" values="14;2;14;14;14;14" dur="4s" repeatCount="indefinite" />
                  </ellipse>
                  <circle cx="128" cy="96" r="3" fill="#ffffff" opacity="0.8"/>
                </g>
                
                <!-- Blushing Cheeks -->
                <circle cx="60" cy="115" r="8" fill="#ec4899" opacity="0.4" filter="blur(2px)"/>
                <circle cx="140" cy="115" r="8" fill="#ec4899" opacity="0.4" filter="blur(2px)"/>

                <!-- Mouth -->
                <path d="M 85 145 Q 100 155 115 145" fill="none" stroke="#e0f2fe" stroke-width="5" stroke-linecap="round" id="robot-mouth" style="transition: all 0.3s;" />

                <!-- 3D Hands (Moves up to cover eyes) -->
                <g id="robot-hands" style="transform: translateY(50px); transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);">
                  <!-- Left Hand -->
                  <rect x="55" y="150" width="40" height="50" rx="20" fill="url(#hand3D)" filter="url(#innerShadow)"/>
                  <!-- Right Hand -->
                  <rect x="105" y="150" width="40" height="50" rx="20" fill="url(#hand3D)" filter="url(#innerShadow)"/>
                </g>
              </svg>
            </div>
            <h2>Sistem PMC</h2>
            <p>Packaging Material Calculator<br>JIT & Inventory Management</p>
          </div>

          <!-- Right: Login Form -->
          <div class="login-form-section">
            <h1>Wilujeng Sumping</h1>
            <p class="subtitle">Mangga lebetkeun email sareng sandi anjeun kanggo lajengkeun</p>
            
            <div id="login-error" style="display:none; background:rgba(239,68,68,0.15); border:1px solid rgba(239,68,68,0.3); color:#ff6b6b; padding:10px 14px; border-radius:10px; margin-bottom:16px; font-size:13px; text-align:center; animation: shake 0.4s ease-in-out;"></div>
            
            <form id="loginForm">
              <div class="login-input-group">
                <input type="email" id="login-email" placeholder=" " required autocomplete="email" />
                <label for="login-email">Email</label>
              </div>
              
              <div class="login-input-group">
                <input type="password" id="login-password" placeholder=" " required />
                <label for="login-password">Password</label>
              </div>
              
              <button type="submit" class="btn-animated-login" id="login-submit-btn">
                <span>Lebet (Sign In)</span>
              </button>
            </form>

            <div style="margin-top:20px; text-align:center; font-size:11px; color:rgba(255,255,255,0.3);">
              PMC JIT System v2.0 — PT. Santos Jaya Abadi
            </div>
          </div>

        </div>
      </div>
      <style>
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
      </style>
    `,S(),B()}function S(){document.getElementById("loginForm").addEventListener("submit",async P=>{P.preventDefault();const I=document.getElementById("login-submit-btn"),y=document.getElementById("login-error"),c=document.getElementById("login-email"),s=document.getElementById("login-password"),o=c.value.trim(),n=s.value;I.innerHTML="<span>Nuju Lebet...</span>",I.style.opacity="0.7",I.disabled=!0,y.style.display="none";try{await window.Auth.login(o,n);const l=document.getElementById("sidebar"),a=document.getElementById("topbar"),r=document.getElementById("main");l&&(l.style.display=""),a&&(a.style.display=""),r&&(r.style.marginLeft="",r.style.paddingTop="");const k=window.Auth.getDefaultRoute();window.location.hash=k.replace("#","")}catch(l){y.textContent="❌ "+(l.message||"Login gagal. Periksa email dan password Anda."),y.style.display="block",I.innerHTML="<span>Lebet (Sign In)</span>",I.style.opacity="1",I.disabled=!1;const a=document.getElementById("robot-mouth");a&&(a.setAttribute("d","M 90 150 Q 100 145 110 150"),setTimeout(()=>a.setAttribute("d","M 85 145 Q 100 155 115 145"),1500))}})}function B(){const T=document.getElementById("robot-eyes"),P=document.getElementById("robot-hands"),I=document.getElementById("robot-mouth"),y=document.getElementById("login-email"),c=document.getElementById("login-password");y&&T&&(y.addEventListener("focus",()=>{P.style.transform="translateY(50px)",I.setAttribute("d","M 85 145 Q 100 155 115 145")}),y.addEventListener("input",s=>{const o=s.target.value.length,l=-12+Math.min(o,25)/25*24,a=4;T.style.transform=`translate(${l}px, ${a}px)`}),y.addEventListener("blur",()=>{T.style.transform="translate(0px, 0px)"})),c&&P&&(c.addEventListener("focus",()=>{P.style.transform="translateY(-70px)",T.style.transform="translate(0px, -5px)",I.setAttribute("d","M 90 150 Q 100 145 110 150")}),c.addEventListener("blur",()=>{P.style.transform="translateY(50px)",T.style.transform="translate(0px, 0px)",I.setAttribute("d","M 85 145 Q 100 155 115 145")}))}return{render:e}})();window.LoginPage=Mt;const At=(()=>{const e={"/":()=>LoginPage.render(),"/dashboard":()=>{TopbarComponent.render("/dashboard"),DashboardPage.render()},"/master/sku":()=>MasterSKUPage.render(),"/master/bom":()=>MasterBOMPage.render(),"/master/block":()=>MasterBlockPage.render(),"/master/line-sku":()=>MasterLineSKUPage.render(),"/master/supplier":()=>MasterSupplierPage.render(),"/master/kamus-opname":()=>MasterKamusOpnamePage.render(),"/schedule":()=>ScheduleImportPage.render(),"/summary":()=>ShiftSummaryPage.render(),"/materials":()=>MaterialCalcPage.render(),"/distribution":()=>DistributionPage.render(),"/distribution/hourly":()=>DistributionHourlyPage.render(),"/stock":()=>StockCheckPage.render(),"/warehouse/stock":()=>WarehouseStockPage.render(),"/warehouse/delivery":()=>WarehouseDeliveryPage.render(),"/warehouse/outbound":()=>WarehouseOutboundPage.render(),"/transit/inbound":()=>InboundTransitPage.render(),"/transit/outbound":()=>TransitOutboundPage.render(),"/transit/stock-on-hand":()=>StockOnHandTransitPage.render(),"/transit/info":()=>LiveDistributionPage.render(),"/transit/mutation":()=>StockMutationPage.render(),"/transit/manual-spb":()=>ManualSpbPage.render(),"/tv/inbound":()=>TvDashboardPage.render(),"/transit/relocation":()=>TransitRelocationPage.render(),"/transit/verify-reject":()=>TransitRejectVerifyPage.render(),"/transit/master-receh":()=>MasterRecehPage.render(),"/transit/opname":()=>TransitOpnamePage.render(),"/transit/anomaly":()=>TransitAnomalyReportPage.render(),"/audit":()=>AuditLogPage.render(),"/produksi/inbound":()=>ProduksiInboundPage.render(),"/produksi/outbound":()=>ProduksiOutboundPage.render(),"/produksi/reject":()=>ProduksiRejectPage.render(),"/produksi/onhand":()=>ProduksiOnhandPage.render(),"/produksi/bpp":()=>ProduksiBppPage.render(),"/produksi/mutation":()=>ProduksiMutasiPage.render(),"/produksi/opname":()=>ProduksiOpnamePage.render(),"/external/onhand-3p2":()=>{ExternalOnhandPage.setDestination("3P2"),ExternalOnhandPage.render()},"/external/onhand-3f2":()=>{ExternalOnhandPage.setDestination("3F2"),ExternalOnhandPage.render()},"/opname-recap":()=>OpnameRecapPage.render(),"/print-barcode":()=>PrintBarcodePage.render(),"/login":()=>LoginPage.render()},S=["/","/login"];function B(){const I=window.location.hash.replace("#","").split("?")[0]||"/",y=e[I],c=document.getElementById("page-content"),s=S.includes(I);if(!s&&window.Auth){if(!window.Auth.isLoggedIn()){window.location.hash="#/login";return}if(!window.Auth.canAccessRoute(I)){const o=window.Auth.getDefaultRoute();window.location.hash=o.replace("#",""),setTimeout(()=>{window.ToastComponent&&ToastComponent.show("⛔ Akses ditolak — Anda tidak memiliki izin untuk halaman tersebut.","error")},300);return}}if((s&&I!=="/"||I==="/login")&&window.Auth&&window.Auth.isLoggedIn()){const o=window.Auth.getDefaultRoute();window.location.hash=o.replace("#","");return}if(c.classList.remove("page-enter"),c.offsetWidth,c.classList.add("page-enter"),ChartWrapper.destroyAll(),y)try{y()}catch(o){c.innerHTML=`
          <div class="empty-state" style="color:red;white-space:pre-wrap;text-align:left;padding:20px">
            <h3 style="color:red">⚠️ Error Rendering Halaman: ${I}</h3>
            <pre style="background:#1a1a2e;padding:16px;border-radius:8px;overflow:auto;font-size:13px;color:#ff6b6b">${o.message}

${o.stack}</pre>
          </div>
        `,console.error("Page render error:",o)}else c.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">🔍</div>
          <div class="empty-state-text">Halaman tidak ditemukan</div>
          <a href="#/" class="btn btn-primary">Kembali ke Dashboard</a>
        </div>
      `;if(typeof SidebarComponent.updateActiveState=="function"?SidebarComponent.updateActiveState():SidebarComponent.render(),window.self!==window.top){const o=document.getElementById("sidebar"),n=document.getElementById("topbar"),l=document.getElementById("main");o&&(o.style.display="none"),n&&(n.style.display="none"),l&&(l.style.marginLeft="0",l.style.paddingTop="0")}}function T(){window.addEventListener("hashchange",B),B()}return{init:T,navigate:B}})();window.Router=At;document.addEventListener("DOMContentLoaded",async()=>{try{await Auth.getSession()}catch{}Auth.isLoggedIn()?window.Notifier&&(window.Notifier.init(),window.PMCStore&&window.PMCStore.on("data_sync_required",()=>{window.Notifier.checkAndNotify()})):(!window.location.hash||window.location.hash==="#/"||window.location.hash!=="#/login")&&(window.location.hash="#/login"),SidebarComponent.render(),Router.init(),Se(async()=>{const{registerSW:e}=await import("./virtual_pwa-register-DA0iAGjU.js");return{registerSW:e}},[]).then(({registerSW:e})=>{e({onNeedRefresh(){console.log("New content available, refreshing...")},onOfflineReady(){console.log("App ready to work offline")}})}).catch(()=>{console.warn("[PWA] Service worker registration skipped (dev mode or unavailable).")})});export{Se as _};
