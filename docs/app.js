const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog')
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;').replaceAll('>','&gt;')
const btn=(t,a,c='')=>'<button type="button" class="'+c+'" onclick="'+esc(a)+'">'+esc(t)+'</button>'
const call=(f,...a)=>f+'('+a.map(x=>JSON.stringify(x)).join(',')+')'
const brand='<b class="brand"><img src="./icon.png">РОСНЕФТЬ</b>'
const fields=['Насос','Нсп, м','Удлинение, м','Рзат','Рбуф','F, Гц','Ток, А','Загрузка, %','ЗСП','Уставка ЗСП','Рпр','Тпр, °C','Отпайка','Изоляция R','Ракт, кВт','Uвых, В','Программа','Состояние','Линия разрядки','Э/Э месяц','Примечание']
const [pump,d,ext,z,buf,,,,,,p]=fields,N='Ндин верт., м',Q='Приёмистость, м³/сут',S='Статус',states=['В работе','Остановлена','На разрядке','Требуется РНО','НЭК в работе','Утилизация','Перемычка','Уточнить'],pf=['БГ',S,Q]
let date=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10),k='',tab='',data,rows,chem
function login(){
 data=null;k='';tab='';rows=[]
 main.innerHTML='<section class="welcome"><div class="land"><small>ПРОМЫСЕЛ</small><h1>Журнал<br>оператора</h1></div><p>Выберите профиль</p>'+btn('Оператор',"startDemo('operator')",'yellow')+btn('Химик',"startDemo('chem')")+'<p><small>Без пароля. Записи доступны в этом браузере и удаляются при очистке данных сайта.</small></p></section>'
}
function startDemo(role){sessionStorage.journalRole=role;refresh()}
async function api(url,b={},headers={}){
 const role=sessionStorage.journalRole
 const storage='operatorPads'
 if(url=='logout'){sessionStorage.removeItem('journalRole');return}
 if(!role)throw Error('Выберите профиль')
 const v=JSON.parse(localStorage[storage]||'null')||{"pads": ["120", "121", "121У", "405", "115", "116", "118", "119"], "directory": {"115": [{"w": "1266", "kind": "ЭЦН", "fromPDF": false, "index": 1, "reported": true}, {"w": "3076", "kind": "ЭЦН", "fromPDF": false, "index": 2, "reported": true}, {"w": "3077", "kind": "ЭЦН", "fromPDF": false, "index": 3, "reported": true}, {"w": "3097", "kind": "ППД", "fromPDF": false, "index": 4, "reported": false}, {"w": "3726", "kind": "ППД", "fromPDF": false, "index": 5, "reported": false}, {"w": "3078", "kind": "ЭЦН", "fromPDF": false, "index": 6, "reported": true}, {"w": "1796", "kind": "БД", "fromPDF": false, "index": 7, "reported": false}, {"w": "5К", "kind": "Контроль", "fromPDF": false, "index": 8, "reported": false}, {"w": "3098", "kind": "ЭЦН", "fromPDF": false, "index": 9, "reported": true}, {"w": "1797", "kind": "ППД", "fromPDF": false, "index": 10, "reported": false}, {"w": "3057", "kind": "ЭЦН", "fromPDF": false, "index": 11, "reported": true}, {"w": "3727", "kind": "ЭЦН", "fromPDF": false, "index": 12, "reported": true}, {"w": "3058", "kind": "ЭЦН", "fromPDF": false, "index": 13, "reported": true}, {"w": "3079", "kind": "ЭЦН", "fromPDF": false, "index": 14, "reported": true}, {"w": "1798", "kind": "ППД", "fromPDF": false, "index": 15, "reported": false}, {"w": "3729", "kind": "ЭЦН", "fromPDF": false, "index": 16, "reported": true}, {"w": "3728", "kind": "ЭЦН", "fromPDF": false, "index": 17, "reported": false}, {"w": "1799", "kind": "ППД", "fromPDF": false, "index": 18, "reported": false}], "116": [{"w": "3100", "kind": "ЭЦН", "fromPDF": false, "index": 1, "reported": true}, {"w": "1288", "kind": "ВДЗ", "fromPDF": false, "index": 2, "reported": false}, {"w": "1287", "kind": "ЭЦН", "fromPDF": false, "index": 3, "reported": true}, {"w": "1267", "kind": "ЭЦН", "fromPDF": false, "index": 4, "reported": true}, {"w": "3118", "kind": "ЭЦН", "fromPDF": false, "index": 5, "reported": true}, {"w": "1268", "kind": "ППД", "fromPDF": false, "index": 6, "reported": false}, {"w": "3099", "kind": "ЭЦН", "fromPDF": false, "index": 7, "reported": true}, {"w": "1815", "kind": "Ликв", "fromPDF": false, "index": 8, "reported": false}, {"w": "3101", "kind": "ЭЦН", "fromPDF": false, "index": 9, "reported": true}, {"w": "1816", "kind": "ЭЦН", "fromPDF": false, "index": 10, "reported": true}, {"w": "3119", "kind": "ППД", "fromPDF": false, "index": 11, "reported": false}, {"w": "1817", "kind": "ЭЦН", "fromPDF": false, "index": 12, "reported": true}, {"w": "3121", "kind": "БД", "fromPDF": false, "index": 13, "reported": true}], "118": [{"w": "2192", "kind": "ЭЦН", "fromPDF": true, "index": 1, "reported": false}, {"w": "3037", "kind": "ППД", "fromPDF": true, "index": 2, "reported": false}, {"w": "3018", "kind": "Консерв", "fromPDF": true, "index": 3, "reported": false}, {"w": "3717", "kind": "ППД", "fromPDF": true, "index": 4, "reported": false}, {"w": "3019", "kind": "ЭЦН", "fromPDF": true, "index": 5, "reported": false}, {"w": "3038", "kind": "БД", "fromPDF": true, "index": 6, "reported": false}, {"w": "1778", "kind": "Консерв", "fromPDF": true, "index": 7, "reported": false}, {"w": "2207", "kind": "ППД", "fromPDF": true, "index": 8, "reported": false}, {"w": "3039", "kind": "БД", "fromPDF": true, "index": 9, "reported": false}, {"w": "3718", "kind": "ППД", "fromPDF": true, "index": 10, "reported": false}, {"w": "1779", "kind": "ППД", "fromPDF": true, "index": 11, "reported": false}, {"w": "3020", "kind": "ЭЦН", "fromPDF": true, "index": 12, "reported": false}, {"w": "3040", "kind": "Ликвидация", "fromPDF": true, "index": 13, "reported": false}], "119": [{"w": "2187", "kind": "Ликвидация", "fromPDF": true, "index": 1, "reported": false}, {"w": "2189", "kind": "ЭЦН", "fromPDF": true, "index": 2, "reported": true}, {"w": "1774", "kind": "Ож. лик.", "fromPDF": true, "index": 3, "reported": false}, {"w": "3714", "kind": "Ликвидация", "fromPDF": true, "index": 4, "reported": false}, {"w": "3015", "kind": "Ликвидация", "fromPDF": true, "index": 5, "reported": false}, {"w": "1184", "kind": "Ликвидация", "fromPDF": true, "index": 6, "reported": false}, {"w": "1775", "kind": "Ликвидация", "fromPDF": true, "index": 7, "reported": false}, {"w": "2204", "kind": "Ликвидация", "fromPDF": true, "index": 8, "reported": false}, {"w": "2755", "kind": "Ликвидация", "fromPDF": true, "index": 9, "reported": false}, {"w": "2190", "kind": "Ликвидация", "fromPDF": true, "index": 10, "reported": false}, {"w": "2191", "kind": "ЭЦН", "fromPDF": true, "index": 11, "reported": true}, {"w": "1185", "kind": "Ликвидация", "fromPDF": true, "index": 12, "reported": false}, {"w": "2205", "kind": "Ликвидация", "fromPDF": true, "index": 13, "reported": false}, {"w": "3182", "kind": "ЭЦН", "fromPDF": true, "index": 14, "reported": true}, {"w": "3016", "kind": "Ликвидация", "fromPDF": true, "index": 15, "reported": false}, {"w": "3036", "kind": "Ликвидация", "fromPDF": true, "index": 16, "reported": false}, {"w": "1165", "kind": "Ликвидация", "fromPDF": true, "index": 17, "reported": false}, {"w": "1205", "kind": "Ликвидация", "fromPDF": true, "index": 18, "reported": false}, {"w": "1776", "kind": "Ликвидация", "fromPDF": true, "index": 19, "reported": false}, {"w": "3017", "kind": "ЭЦН", "fromPDF": true, "index": 20, "reported": true}, {"w": "2206", "kind": "ЭЦН", "fromPDF": true, "index": 21, "reported": true}, {"w": "2756", "kind": "Ож. лик.", "fromPDF": true, "index": 22, "reported": false}, {"w": "2191", "kind": "ЭЦН", "fromPDF": true, "index": 23, "reported": true}, {"w": "1777", "kind": "ППД", "fromPDF": true, "index": 24, "reported": false}, {"w": "1186", "kind": "Ликвидация", "fromPDF": true, "index": 25, "reported": false}, {"w": "2161", "kind": "", "index": null, "reported": true}], "120": [{"w": "2151", "kind": "ВДЗ", "fromPDF": false, "index": 1, "reported": false}, {"w": "1155", "kind": "ЭЦН", "fromPDF": false, "index": 2, "reported": true}, {"w": "2143", "kind": "ЭЦН", "fromPDF": false, "index": 3, "reported": true}, {"w": "2162", "kind": "ЭЦН", "fromPDF": false, "index": 4, "reported": true}, {"w": "3169", "kind": "ППД", "fromPDF": false, "index": 5, "reported": false}, {"w": "2152", "kind": "ППД", "fromPDF": false, "index": 6, "reported": false}, {"w": "1148", "kind": "ППД", "fromPDF": false, "index": 7, "reported": false}, {"w": "2757", "kind": "ППД", "fromPDF": false, "index": 8, "reported": false}, {"w": "1166", "kind": "ЭЦН", "fromPDF": false, "index": 9, "reported": true}, {"w": "1149", "kind": "ППД", "fromPDF": false, "index": 10, "reported": false}, {"w": "1167", "kind": "ЭЦН", "fromPDF": false, "index": 11, "reported": true}, {"w": "3183", "kind": "ЭЦН", "fromPDF": false, "index": 12, "reported": true}, {"w": "3184", "kind": "ППД", "fromPDF": false, "index": 13, "reported": false}, {"w": "1156", "kind": "БД", "fromPDF": false, "index": 14, "reported": true}, {"w": "1748", "kind": "БД", "fromPDF": false, "index": 15, "reported": true}, {"w": "2144", "kind": "ППД", "fromPDF": false, "index": 16, "reported": false}, {"w": "2153", "kind": "БД", "fromPDF": false, "index": 17, "reported": true}, {"w": "2163", "kind": "БД", "fromPDF": false, "index": 18, "reported": true}, {"w": "1157", "kind": "ППД", "fromPDF": false, "index": 19, "reported": false}, {"w": "1150", "kind": "ЭЦН", "fromPDF": false, "index": 20, "reported": true}, {"w": "3185", "kind": "ЭЦН", "fromPDF": false, "index": 21, "reported": true}, {"w": "1168", "kind": "ЭЦН", "fromPDF": false, "index": 22, "reported": true}, {"w": "1151", "kind": "ЭЦН", "fromPDF": false, "index": 23, "reported": true}, {"w": "1158", "kind": "ЭЦН", "fromPDF": false, "index": 24, "reported": true}], "121": [{"w": "1743", "kind": "БД", "fromPDF": false, "index": 1, "reported": false}, {"w": "1103", "kind": "ЭЦН", "fromPDF": false, "index": 2, "reported": true}, {"w": "1112", "kind": "ППД", "fromPDF": false, "index": 3, "reported": false}, {"w": "2109", "kind": "ВДЗ", "fromPDF": false, "index": 4, "reported": false}, {"w": "2119", "kind": "ЭЦН", "fromPDF": false, "index": 5, "reported": false}, {"w": "2130", "kind": "ЭЦН", "fromPDF": false, "index": 6, "reported": true}, {"w": "1113", "kind": "ППД", "fromPDF": false, "index": 7, "reported": false}, {"w": "1122", "kind": "ЭЦН", "fromPDF": false, "index": 8, "reported": true}, {"w": "2743", "kind": "ППД", "fromPDF": false, "index": 9, "reported": false}, {"w": "1123", "kind": "ЭЦН", "fromPDF": false, "index": 10, "reported": true}, {"w": "1749", "kind": "ЭЦН", "fromPDF": false, "index": 11, "reported": true}, {"w": "2744", "kind": "ППД", "fromPDF": false, "index": 12, "reported": false}, {"w": "2131", "kind": "ЭЦН", "fromPDF": false, "index": 13, "reported": false}], "405": [{"w": "53227", "kind": "", "index": null, "reported": true}, {"w": "51991", "kind": "", "index": null, "reported": true}, {"w": "50932", "kind": "", "index": null, "reported": true}, {"w": "55136", "kind": "", "index": null, "reported": true}, {"w": "55174", "kind": "", "index": null, "reported": true}, {"w": "52043", "kind": "", "index": null, "reported": true}, {"w": "52009", "kind": "", "index": null, "reported": true}, {"w": "52038", "kind": "", "index": null, "reported": true}, {"w": "52041", "kind": "", "index": null, "reported": true}, {"w": "52008", "kind": "", "index": null, "reported": true}, {"w": "52045", "kind": "", "index": null, "reported": true}, {"w": "52000", "kind": "", "index": null, "reported": true}, {"w": "52037", "kind": "", "index": null, "reported": true}, {"w": "50133", "kind": "", "index": null, "reported": true}, {"w": "52065", "kind": "", "index": null, "reported": true}, {"w": "52050", "kind": "", "index": null, "reported": true}, {"w": "53576", "kind": "", "index": null, "reported": true}, {"w": "52053", "kind": "", "index": null, "reported": true}, {"w": "55135", "kind": "", "index": null, "reported": true}], "121У": [{"w": "63255", "kind": "", "index": null, "reported": true}, {"w": "64993", "kind": "", "index": null, "reported": true}, {"w": "63254", "kind": "", "index": null, "reported": true}, {"w": "64987", "kind": "", "index": null, "reported": true}, {"w": "64985", "kind": "", "index": null, "reported": true}, {"w": "64989", "kind": "", "index": null, "reported": true}, {"w": "64991", "kind": "", "index": null, "reported": true}, {"w": "64990", "kind": "", "index": null, "reported": true}, {"w": "64207", "kind": "", "index": null, "reported": true}, {"w": "63256", "kind": "", "index": null, "reported": true}, {"w": "64209", "kind": "", "index": null, "reported": true}, {"w": "63263", "kind": "", "index": null, "reported": true}, {"w": "63267", "kind": "", "index": null, "reported": true}, {"w": "64984", "kind": "", "index": null, "reported": true}, {"w": "64988", "kind": "", "index": null, "reported": true}, {"w": "63249", "kind": "", "index": null, "reported": true}, {"w": "63272", "kind": "", "index": null, "reported": true}, {"w": "64208", "kind": "", "index": null, "reported": true}, {"w": "64206", "kind": "", "index": null, "reported": true}, {"w": "64204", "kind": "", "index": null, "reported": true}, {"w": "63258", "kind": "", "index": null, "reported": true}, {"w": "64992", "kind": "", "index": null, "reported": true}, {"w": "64986", "kind": "", "index": null, "reported": true}, {"w": "64205", "kind": "", "index": null, "reported": true}]}, "units": {"115": {"count": 2, "temporary": false}, "116": {"count": 2, "temporary": false}, "118": {"count": 1, "temporary": false}, "119": {"count": 2, "temporary": false}, "120": {"count": 4, "temporary": false}, "121": {"count": 1, "temporary": false}, "405": {"count": 2, "temporary": false}, "121У": {"count": 1, "temporary": true}}, "bg": {"115": {"count": 2}, "116": {"count": 1}, "118": {"count": 1}, "119": {"count": 2}, "120": {"count": 2}, "121": {"count": 1}, "405": {"count": 0, "note": "Нагнетание без БГ"}, "121У": {"count": 0, "note": "БГ и водовода пока нет"}}, "canStop": true, "inventory": [{"k": "118", "kind": "Замер", "number": "3020", "agzu": ""}], "reference": [{"k": "120", "w": "3169", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "120", "w": "2152", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "120", "w": "1148", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "120", "w": "2757", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "120", "w": "3184", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "120", "w": "2144", "БГ": "БГ-2", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "120", "w": "1149", "БГ": "БГ-2", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "120", "w": "1157", "БГ": "БГ-2", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "121", "w": "1743", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "121", "w": "1112", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "121", "w": "1113", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "121", "w": "2743", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "121", "w": "2744", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "405", "w": "52051", "БГ": "", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "405", "w": "52042", "БГ": "", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "115", "w": "3097", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "115", "w": "3726", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "115", "w": "1797", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "115", "w": "1798", "БГ": "БГ-2", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "115", "w": "1799", "БГ": "БГ-2", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "116", "w": "1268", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "116", "w": "3119", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "118", "w": "3037", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "118", "w": "3717", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "118", "w": "2207", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "118", "w": "3718", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "118", "w": "1779", "БГ": "БГ-1", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}, {"k": "119", "w": "1777", "БГ": "БГ-2", "date": "2026-12-10", "type": "ППД", "source": "ППД на 10.12.2026 • лист обновлён 06.12.2026", "sample": true}], "rows": [], "saved": []}
 function add(k,kind,number,agzu){
  let x=v.inventory.find(i=>i.k==k&&i.kind==kind&&i.number==number)
  if(!x){x={k,kind,number};v.inventory.push(x)}
  if(agzu!==undefined)x.agzu=agzu
 }
 if(url=='inventory'){
  if(b.numbers.some(n=>!/^[-0-9A-ZА-ЯЁ./]{1,20}$/.test(n)))throw Error('Проверьте номера')
  for(const n of b.numbers)add(b.k,b.kind,n,b.agzu||b.clear?b.agzu:undefined)
 }
 if(url=='save'&&!v.saved.includes(headers['x-entry'])){
  for(const e of b){
   v.rows.push({...e,user:role})
   if(e.type=='Паспорт'&&'АГЗУ' in e)add(e.k,'Замер',e.w,e.АГЗУ)
  }
  v.saved.push(headers['x-entry'])
 }
 if(url!='data')localStorage[storage]=JSON.stringify(v)
 return {...v,role,user:'На устройстве · '+role}
}
const pendingKey=user=>'pending:'+user
const pending=user=>JSON.parse(localStorage.getItem(pendingKey(user))||'[]')
function showData(v){
 const q=pending(v.user)
 try{sessionStorage.setItem('journalDemoSnapshot',JSON.stringify(v))}catch{}
 const current=structuredClone(v)
 for(const batch of q)for(const e of batch.list){
  current.rows.push({...e,user:v.user})
  if(e.type=='Паспорт'&&'АГЗУ' in e){
   let x=current.inventory.find(x=>x.k==e.k&&x.kind=='Замер'&&x.number==e.w)
   if(!x){x={k:e.k,kind:'Замер',number:e.w};current.inventory.push(x)}
   x.agzu=e.АГЗУ
  }
 }
 apply(current)
}
let busy
async function sync(user){
 if(busy)await busy
 busy=(async()=>{
  let v
  while(pending(user).length){
   const b=pending(user)[0]
   v=await api('save',b.list,{'x-entry':b.id,'x-profile':user})
   localStorage.setItem(pendingKey(user),JSON.stringify(pending(user).filter(x=>x.id!=b.id)))
  }
  return v||await api('data')
 })()
 try{return await busy}finally{busy=null}
}
async function refresh(){
 try{
  let v=await api('data')
  if(pending(v.user).length){try{v=await sync(v.user)}catch(e){if(!data&&e.status==401)throw e;alert('Остались неотправленные записи. '+e.message)}}
  showData(v)
 }catch(e){
  const cached=sessionStorage.getItem('journalDemoSnapshot')
  if(cached&&e instanceof TypeError)showData(JSON.parse(cached))
  else throw e
 }
}
async function save(list){
 const user=data.user,id=crypto.randomUUID(),key=pendingKey(user)
 localStorage.setItem(key,JSON.stringify([...pending(user),{id,list}]))
 try{
  const v=await sync(user)
  dlg.close();showData(v)
 }catch(e){
  if(e.status===400||e.status===403)localStorage.setItem(key,JSON.stringify(pending(user).filter(x=>x.id!=id)))
  if(!(e instanceof TypeError))throw e
  dlg.close();showData(JSON.parse(sessionStorage.getItem('journalDemoSnapshot')))
 }
}
window.addEventListener('online',()=>{if(data)refresh()})
window.addEventListener('offline',()=>{if(data&&!dlg.open)draw()})
const norm=value=>String(value??'').trim().toUpperCase().replace(/\s+/g,'')
function apply(v){
 data=v
 for(const x of v.rows)if(x.Ракт&&!x['Ракт, кВт']){x['Ракт, кВт']=x.Ракт;delete x.Ракт}
 chem=v.role=='chem'
 if(!data.pads.includes(k)){k='';if(tab=='Шахматка')tab=''}
 rows=v.rows.filter(r=>r.date<=date).sort((a,b)=>a.date.localeCompare(b.date))
 draw()
}
function go(n='',t=''){
 k=norm(n)
 if(!data.pads.includes(k))k=''
 tab=t||'АГЗУ'
 draw()
 scrollTo(0,0)
}
const unique=a=>[...new Set(a)],get=(type,n=k)=>rows.filter(r=>r.k==n&&(!type||r.type==type)),last=(type,w)=>get(type).filter(r=>!w||r.w==w).at(-1)||{}
const equipment=(kind,n=k)=>data.inventory.filter(r=>r.k==n&&r.kind==kind)
const archive=(n=k)=>data.reference.filter(r=>r.k==n)
const directory=(n=k)=>data.directory?.[n]||[]
const itemFor=(w,n=k)=>directory(n).find(r=>r.w===w)
const statusEvent=(w,n=k)=>get('Состояние',n).filter(r=>r.w===w).at(-1)
const isDown=r=>r&&['Останов','Ремонт КРС'].includes(r.Состояние)
function statusChip(w,printing=false){
 const event=statusEvent(w)
 const name=event?.Состояние||daily(w).Состояние
 if(name)return '<span class="tag '+(isDown(event)?'stopped':name=='В работе'?'green':'')+'">'+esc(name)+'</span>'
 return !printing&&itemFor(w)?.reported?'<span class="tag prior">По фото</span>':'—'
}
function stopForm(w){
 const prev=statusEvent(w)
 const down=isDown(prev)
 const title='Скважина '+w+' · '+date.split('-').reverse().join('.')
 modal(title,(down?'<p>'+statusChip(w)+' с '+esc(prev.date.split('-').reverse().join('.'))+'</p>':'')+
 '<label class="checkline"><input type="checkbox" name="krs" '+(prev?.Состояние=='Ремонт КРС'?'checked':'')+'>КРС · капитальный ремонт</label>'+
 '<p id="stopInfo"></p><label>Причина или комментарий<textarea name="note" rows="2"></textarea></label>'+
 (down?btn('Отметить пуск',call('restartWell',w),'startWell'):''),
 v=>save([{type:'Состояние',w,k,date,Состояние:v.krs?'Ремонт КРС':'Останов',Комментарий:v.note.trim()}]))
 const checkbox=dlg.querySelector('[name=krs]')
 checkbox.onchange=()=>{
  const text=checkbox.checked?'Ремонт КРС':'Останов'
  $('#stopInfo').textContent='В шахматке появится «'+text+'». Состояние сохранится до пуска или следующего изменения.'
  dlg.querySelector('form button.yellow').textContent=checkbox.checked?'Сохранить ремонт КРС':'Сохранить останов'
 }
 checkbox.onchange()
}
function restartWell(w){
 if(confirm('Отметить пуск скважины '+w+' за '+date.split('-').reverse().join('.')+'?'))
  save([{type:'Состояние',w,k,date,Состояние:'В работе',Комментарий:dlg.querySelector('[name=note]').value.trim()}])
}
function stateButton(w){
 return data.canStop?btn(isDown(statusEvent(w))?'Изменить / пуск':'Останов',call('stopForm',w),'stateButton'):''
}
function placement(){
 const list=directory()
 if(!list.length)return ''
 const ordered=list.some(r=>r.index)
 const fromPDF=list.some(r=>r.fromPDF)
 const heads=ordered?['№','Скв.','По листу','По рапорту','Архив ППД']:['Скв.','По рапорту']
 const lines=list.map(r=>{
  const pp=archive().find(a=>a.w===r.w)
  const check=(r.kind=='БД'&&(r.reported||pp))||(r.kind=='ЭЦН'&&!r.reported)||(r.kind=='ППД'&&!pp)
  const well=btn(r.w,call('historyWell',k,r.w))
  const report=r.reported?'Есть замер':'—'
  return ordered?[r.index?String(r.index):"—",well,'<span class="tag '+(check?'':'prior')+'">'+esc(r.kind||'Уточнить')+'</span>',report,esc(pp?.[S]||'—')]:[well,report]
 })
 return '<section><h2>'+(ordered?'Раскустовка':'Скважины из рапорта')+' · '+list.length+'</h2><small>'+
 (fromPDF?'Архивная раскустовка из PDF. Типы в таблице указаны на дату документа. ':'')+
 (ordered?'Порядок строк с листа. Жёлтым выделены расхождения и позиции для сверки.':'Порядок на кусте пока неизвестен.')+
 ' Наличие замера на фото не подтверждает работу сегодня.</small>'+table(heads,lines)+'</section>'
}
const wells=(type,n=k)=>unique([
 ...directory(n).filter(r=>type=='Замер'?r.reported:type=='ППД'&&r.kind=='ППД').map(r=>r.w),
 ...equipment(type,n).map(r=>r.number),
 ...data.rows.filter(r=>r.k==n&&r.type==type).map(r=>r.w),
 ...(type=='ППД'?archive(n).map(r=>r.w):[])
])
const bgInfo=(n=k)=>data.bg?.[n]
const bgList=()=>Array.from({length:bgInfo()?.count||0},(_,i)=>String(i+1))
function bgSummary(n=k){
 const b=bgInfo(n)
 return b?.note?esc(b.note):'БГ · '+(b?.count??'не уточнено')
}
const temporary=(n=k)=>data.units?.[n]?.temporary
const unitName=n=>'АГЗУ '+n+(temporary()&&n=='1'?' · временная':'')
const agzus=(n=k)=>unique([...Array.from({length:data.units?.[n]?.count||0},(_,i)=>String(i+1)),...equipment('АГЗУ',n).map(r=>r.number),...get('АГЗУ',n).map(r=>r['Номер АГЗУ']).filter(Boolean)])
const assigned=w=>equipment('Замер').find(r=>r.number==w)?.agzu||''
function draw(){
 main.innerHTML='<header>'+brand+'<b class="push">/ Журнал оператора</b><small>'+(chem?'Химик':'Оператор')+' · '+'На устройстве'+'</small><input type="date" value="'+date+'" onchange="if(this.value){date=this.value;apply(data)}">'+btn('Обновить','refresh()')+btn('Выйти',"api('logout').then(login)")+'</header>'
 const count=pending(data.user).length
 main.innerHTML+='<div class="switch">'+btn('Мои кусты','go()',tab!='Шахматка'?'on':'')+btn('Шахматка',call('go',k||data.pads[0],'Шахматка'),tab=='Шахматка'?'on':'')+'</div>'+(count||!navigator.onLine?'<p class="tag">Локальный журнал · без синхронизации</p>':'')
 if(tab=='Шахматка'){board();return}
 if(!k){
  main.innerHTML+='<div class="land"><small>ЖУРНАЛ ОПЕРАТОРА</small><h1>Мои кусты</h1><b>'+data.pads.length+' кустов &nbsp; / &nbsp; '+data.pads.reduce((sum,n)=>sum+wells('Замер',n).length,0)+' в добыче</b></div><input class="finder" placeholder="Поиск по номеру куста или скважины" oninput="cards(this.value)"><div class="cards"></div>'
  cards('');return
 }
 main.innerHTML+='<div class="row"><h1 class="push">Куст '+esc(k)+'</h1>'+(!chem?btn('+ Заметка','note()','yellow'):'')+'</div><nav class="tabs">'+['АГЗУ','БГ','ЛП','УДЭ','Заметки','Состав','ППД','Химия','Рапорт'].map(t=>btn(t,call('go',k,t),t==tab?'on':'')).join('')+'</nav><div id="body"></div>'
 $('nav .on')?.scrollIntoView({block:'nearest',inline:'nearest'})
 let out=$('#body'),tools='',body=''
 if(tab=='АГЗУ'){
 const ws=wells('Замер')
 body='<div class="units">'+agzus().map(n=>{
 const linked=ws.filter(w=>assigned(w)==n)
 const pressure=get('АГЗУ').filter(x=>x['Номер АГЗУ']==n&&x.Давление).at(-1)
 return '<section><div class="row"><b class="push">'+esc(unitName(n))+'</b>'+(!chem?btn('+ Событие',call('eventForm','АГЗУ',n),'yellow'):'')+'</div><p>'+(pressure?esc(pressure.Давление)+' ат · '+esc(pressure.date):'Давление не внесено')+'</p><small>Скважин · '+linked.length+'</small><div class="row">'+linked.map(w=>btn(w,call('historyWell',k,w))).join('')+'</div>'+(!chem?btn('Привязать скважины',call('inventoryForm','Замер','',n),'link'):'')+'</section>'
 }).join('')+'</div><small>Номера установок условные. Привязку можно изменить в паспорте скважины.</small><h2>События АГЗУ</h2>'+log(get('АГЗУ').reverse())
 if(!agzus().length&&!chem)tools=btn('+ АГЗУ',"inventoryForm('АГЗУ')")
 }
 else if(tab=='Состав')body=composition()
 else if(tab=='Шахматка')body=matrix(false)
 else if(tab=='Заметки')body=log(get().filter(r=>r.type=='Заметка'||r.Замечание||r.Текст).reverse())
 else if(tab=='УДЭ'){if(chem)tools=btn('+ Уровень',"eventForm('УДЭ')",'yellow');body=log(get('УДЭ').reverse())}
 else if(tab=='ЛП'){body=walk()}
 else if(tab=='БГ'&&bgInfo()){
  body='<section><h2>'+bgSummary()+'</h2><div class="row">'+bgList().map(n=>btn('+ Событие БГ '+n,call('eventForm','БГ',n),'yellow')).join('')+'</div></section>'
  if(get('БГ').length)body+=log(get('БГ').reverse())
 }
 else if(tab=='ППД'){tools=chem?'':btn('Из фото','scan()')+btn('+ Скважина ППД',"edit('','ППД')",'yellow');body=ppd(false)}
 else if(tab=='Рапорт'){tools=btn(shortReport?'Полный рапорт':'По образцу','shortReport=!shortReport;draw()')+btn('Скачать Excel по образцу','excelReport()','yellow')+btn('Скачать HTML','download()')+btn('Печать / PDF','print()')+(chem?'':btn('+ Комментарий',"eventForm('Рапорт')"));body=report()}
 else{let types=tab=='Химия'?['УДЭ','БРХ','Закачка']:[tab];if(chem==(tab=='Химия'))tools=types.map(t=>btn('+ '+(t=='АГЗУ'?'Событие / давление':t),call('eventForm',t),'yellow')).join('');body=log(get().filter(r=>types.includes(r.type)).reverse())}
 out.innerHTML='<div class="row no">'+tools+'</div>'+body
}
function cards(q){
 q=norm(q)
 $('.cards').innerHTML=data.pads.map(n=>{
  const a=wells('Замер',n),b=wells('ППД',n),matches=unique([...a,...b,...directory(n).map(r=>r.w)]).filter(x=>x.includes(q))
  const down=a.filter(w=>isDown(statusEvent(w,n)))
  const repair=down.filter(w=>statusEvent(w,n).Состояние=='Ремонт КРС')
  if(!n.includes(q)&&!matches.length)return ''
  return '<div class="card"><button class="padName" onclick="'+esc(call('go',n))+'">Куст '+esc(n)+'<span>→</span></button><small>Добыча · '+(a.length||'—')+' &nbsp; ППД · '+(b.length||'—')+'</small><small style="margin-top:5px">АГЗУ · '+(agzus(n).length||'—')+(temporary(n)?' временная':'')+'</small><small style="margin-top:5px">'+bgSummary(n)+'</small>'+(down.length?'<small class="stopped">Останов · '+down.length+' &nbsp; КРС · '+repair.length+'</small>':'')+'<div class="meter"><i style="width:'+100*a.filter(w=>get('Замер',n).some(r=>r.date==date&&r.w==w)).length/Math.max(a.length,1)+'%"></i></div><nav>'+['АГЗУ','БГ','ППД'].map(t=>btn(t,call('go',n,t))).join('')+'</nav>'+btn('Шахматка',call('go',n,'Шахматка'),'quick')+btn('Состав куста',call('go',n,'Состав'),'link')+(q?'<div>'+matches.map(w=>btn(w,call('historyWell',n,w))).join('')+'</div>':'')+'</div>'
 }).join('')||'Ничего не найдено'
}
function composition(){
 const a=wells('Замер'),b=wells('ППД'),ags=agzus()
 let html='<h2>Состав куста · '+unique([...a,...b,...directory().map(r=>r.w)]).length+' скв.</h2><p>Добыча · '+a.length+' &nbsp; ППД · '+b.length+' &nbsp; АГЗУ · '+ags.length+' &nbsp; '+bgSummary()+'</p>'
 if(!chem)html+='<div class="row">'+btn('+ Скважины',"inventoryForm('Замер')",'yellow')+btn('+ ППД',"inventoryForm('ППД')")+btn('+ АГЗУ',"inventoryForm('АГЗУ')")+'</div>'
 html+=placement()
 for(const ag of [...ags,'']){
  const ws=a.filter(w=>assigned(w)==ag)
  if(!ag&&!ws.length)continue
  html+='<section><div class="row"><b class="push">'+(ag?esc(unitName(ag)):'Без привязки')+' · '+ws.length+'</b>'+(!chem?btn('+ Скважины',call('inventoryForm','Замер','',ag)):'')+'</div><p class="row">'+ws.map(w=>btn(w,call('historyWell',k,w))).join('')+'</p></section>'
 }
 if(!a.length)html+='<p>Добывающие скважины пока не внесены.</p>'
 if(b.length)html+='<h2>ППД · '+b.length+'</h2><div class="row">'+b.map(w=>btn(w,call('historyWell',k,w))).join('')+'</div>'
 return html
}
function inventoryForm(kind,w='',ag=''){
 const label=kind=='АГЗУ'?'АГЗУ':kind=='Замер'?'Добывающие скважины':'Скважины ППД'
 const select=kind=='Замер'?'<label>АГЗУ<select name="agzu"><option value="">'+(w?'Без привязки':'Сохранить прежние привязки')+'</option>'+agzus().map(n=>'<option '+(ag==n?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select></label>':''
 modal(label+' · Куст '+k,'<label>Номера через пробел, запятую или с новой строки<textarea name="numbers" required rows="4" '+(w?'readonly':'')+'>'+esc(w)+'</textarea></label><p id="count"></p>'+select+'<p><small>Повторные номера не увеличивают счётчик. Состав куста общий для всех дат.</small></p>',async v=>{
  const numbers=parse(v.numbers)
  if(!numbers.length)return alert('Укажите номера')
  if(kind=='Замер'&&v.agzu&&numbers.every(w=>wells('Замер').includes(w))){
   return save(numbers.map(w=>({type:'Паспорт',k,w,date,АГЗУ:v.agzu})))
  }
  if(pending(data.user).length)return alert('Изменение состава доступно после синхронизации')
  const result=await api('inventory',{k,kind,numbers,agzu:v.agzu||'',clear:!!w})
  dlg.close();showData(result)
 })
 function parse(s){return unique(s.split(/[\s,;]+/).map(norm).filter(Boolean))}
 const area=dlg.querySelector('textarea')
 area.oninput=()=>$('#count').textContent='Уникальных номеров · '+parse(area.value).length
 area.oninput()
}
function table(headers,lines){return '<div class="scroll"><table><thead><tr>'+headers.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+lines.map(l=>'<tr>'+l.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
const num=x=>String(x??'').trim()?Number(String(x).replace(',','.')):NaN
function level(r){let a=num(r[d]),e=num(r[ext]||0),v=a-e-(num(r[p])-num(r[z]))*10/.871;return a>0&&e>=0&&e<=a&&v>=0&&v<=a-e?String(Math.round(v*100)/100):''}
function daily(w){
 const r={w}
 for(const x of get().filter(x=>x.w==w)){
  if(x.type=='Замер'&&x.date==date)Object.assign(r,x)
  if(x.type=='Замер'||x.type=='Паспорт')for(const f of [pump,d,ext])if(x[f]||x.type=='Паспорт'&&f in x)r[f]=x[f]
 }
 return r
}
function matrix(printing){
 let ws=wells('Замер'),cols=['АГЗУ',pump,d,ext,N,...fields.slice(3).filter(f=>f!='Состояние'),'ЛП','ГК','УДЭ']
 const stopped=ws.filter(w=>isDown(statusEvent(w)))
 const info=stopped.length?'<p><b>Остановлено · '+stopped.length+'</b> &nbsp; '+stopped.map(w=>esc(w)+' — '+esc(statusEvent(w).Состояние)).join(', ')+'</p>':''
 const note=!printing&&directory().some(r=>r.reported)?'<small>«По фото» означает, что скважина была в присланном рапорте. Текущий статус не проверен.</small>':''
 return '<h2>Добыча · '+ws.length+'</h2>'+info+note+'<p><small>Давления в ат • ρ = 0,871 г/см³ • Ндин по вертикали. Прочерк означает отсутствие данных. ГК со звёздочкой — предположение.</small></p>'+table(['Скв.','Состояние',...cols],ws.map(w=>{let r=daily(w),o=last('Обход',w);r.Состояние=statusEvent(w)?.Состояние||r.Состояние;r.АГЗУ=assigned(w);r[N]=level(r);r.ЛП=o.ЛП;r.ГК=o.ГК||(/работает|в работе/i.test(r.Состояние||'')&&!/не работает/i.test(r.Состояние)?'Работает*':'');r.УДЭ=last('УДЭ',w).Уровень
 return [printing?esc(w):btn(w,call('historyWell',k,w))+(!chem?btn('✎',call('edit',w)):''),statusChip(w,printing)+(printing?'':stateButton(w)),...cols.map(c=>esc(r[c]||'—'))]}))}
function ppd(printing){
 const ws=wells('ППД')
 const today=ws.map(w=>last('ППД',w)).filter(r=>r.date==date)
 function lines(list,editable){
  return table(['Скв.',...pf],list.map(r=>[
   printing?esc(r.w):btn(r.w,call('historyWell',k,r.w))+(editable&&!chem?btn('✎',call('edit',r.w,'ППД')):''),
   esc(r.БГ||'—'),'<span class="tag '+([states[0],states[4]].includes(r[S])?'green':'')+'">'+esc(r[S]||'Нет данных')+'</span>',esc(r[Q]||'—')]))
 }
 const saved='<h2>ППД за '+date.split('-').reverse().join('.')+' · '+today.length+' из '+ws.length+'</h2>'
 if(printing)return saved+(today.length?lines(today,false):'<p>Нет записей за выбранную дату.</p>')
 const old=archive()
 const prev=ws.map(w=>last('ППД',w)).filter(r=>r.date&&r.date<date)
 let html=(bgInfo()?.note?'<p class="tag">'+bgSummary()+'</p>':'')+saved+(today.length?lines(today,true):'<p>За эту дату записей нет.</p>')
 const pending=ws.filter(w=>!today.some(r=>r.w==w))
 if(pending.length&&!chem)html+='<details><summary>Внести данные по скважинам · '+pending.length+'</summary><div class="row">'+pending.map(w=>btn(w,call('edit',w,'ППД'))).join('')+'</div></details>'
 if(prev.length)html+='<details><summary>Предыдущие записи · '+prev.length+'</summary>'+log(prev)+'</details>'
 if(old.length){
  const active=old.filter(r=>[states[0],states[4]].includes(r[S])).length
  html+='<section class="archive"><h2>Архив ППД</h2><p><small>Сведения из архива не входят в рапорт автоматически.</small></p><p>В работе с учётом НЭК · '+active+' &nbsp; На разрядке · '+old.filter(r=>r[S]==states[2]).length+'</p>'+lines(old,false)+'</section>'
 }
 return html
}
function log(a){return a.map(r=>'<section><small>'+esc(r.date)+' · '+esc(r.user)+' '+(r.time?new Date(r.time).toLocaleTimeString('ru'):'')+'</small><h3>'+esc(r.type)+' '+esc(r.w)+'</h3><p>'+Object.entries({...r,[N]:level(r)}).filter(([f,v])=>v&&!['type','k','w','date','user','time','sample','source'].includes(f)).map(([f,v])=>esc(f)+' <b>'+esc(v)+'</b>').join(' &nbsp; · &nbsp; ')+'</p></section>').join('')||'<p>Записей пока нет</p>'}
function modal(title,content,submit){dlg.innerHTML='<div class="row"><h2 class="push">'+esc(title)+'</h2>'+btn('×','dlg.close()')+'</div><form>'+content+(submit?'<button class="yellow">Сохранить</button>':'')+'</form>';dlg.showModal();dlg.scrollTop=0;dlg.querySelector('form').onsubmit=e=>{e.preventDefault();if(submit)submit(Object.fromEntries(new FormData(e.target)))}}
function board(){
 main.innerHTML+='<h1>Шахматка</h1><input class="finder" type="search" placeholder="Найти скважину по всем кустам" oninput="findWell(this.value)"><div id="matches"></div><div class="pads">'+data.pads.map(n=>btn(n,call('go',n,'Шахматка'),n==k?'on':'')).join('')+'</div><div class="row"><h2 class="push">Куст '+esc(k)+'</h2>'+(!chem?btn('Из фото','scan()')+btn('+ Замер','edit()')+btn('Внести рапорт','enterReport()','yellow'):'')+btn('Скачать Excel','excelReport()')+btn('Рапорт',call('go',k,'Рапорт'))+'</div><div id="body">'+matrix(false)+'</div>'
}
function findWell(q){
 q=norm(q)
 $('#matches').innerHTML=q?data.pads.flatMap(n=>wells('Замер',n).filter(w=>w.includes(q)).map(w=>btn(w+' · куст '+n,call('historyWell',n,w)))).join('')||'Нет совпадений':''
}
function note(w=''){
 modal('Заметка · куст '+k,'<label>Скважина (необязательно)'+input('w',w)+'</label><label>Замечание<textarea name="Текст" required rows="4"></textarea></label>',v=>{
 if(!v.Текст.trim())return
 v.w=norm(v.w)
 if(v.w&&!allNumbers().includes(v.w))return alert('Проверьте скважину на этом кусте')
 save([{...v,k,date,type:'Заметка'}])
 })
}
const allNumbers=()=>unique([...wells('Замер'),...wells('ППД'),...directory().map(r=>r.w)])
function historyWell(n,w){
 if(k!==n)go(n,tab=='Шахматка'?'Шахматка':'Состав')
 const r=itemFor(w), prod=wells('Замер').includes(w), current=daily(w)
 const entries=get().filter(x=>x.w==w).reverse()
 const text='<p>Куст '+esc(n)+' · '+(r?.index?'Позиция '+r.index+' · '+esc(r.kind):'Позиция не указана')+'</p>'
 const actions='<div class="row">'+(prod?statusChip(w):'')+(!chem?btn('+ Заметка',call('note',w))+(prod?btn('+ Замер',call('edit',w))+stateButton(w):''):'')+'</div>'
 const unit=assigned(w)
 const formBody=chem?'<p>'+[current[pump],current[d],unit].map(x=>esc(x||'—')).join(' · ')+'</p>':
  '<div class="grid">'+form([pump,d],current).slice(18,-6)+'<label>АГЗУ<select name="АГЗУ"><option value="">Без привязки</option>'+agzus().map(u=>'<option value="'+esc(u)+'" '+(unit==u?'selected':'')+'>'+esc(unitName(u))+'</option>').join('')+'</select></label></div><label>Замечание<textarea name="Замечание" rows="2"></textarea></label>'
 modal('Паспорт · '+w,text+actions+formBody,chem?null:async v=>{
  if(v[d]&&!(num(v[d])>0&&Number.isFinite(num(v[d]))))return alert('Проверьте глубину спуска')
  if(!prod&&!v.АГЗУ)delete v.АГЗУ
  if(!prod&&v.АГЗУ&&!confirm('Добавить скважину в добычу и привязать к АГЗУ?'))return
  await save([{...v,type:'Паспорт',k,w,date}])
 })
 dlg.insertAdjacentHTML('beforeend','<h3>История и замечания</h3>'+log(entries)+archive().filter(x=>x.w==w).map(x=>'<h3>Архив ППД</h3>'+log([x])).join(''))
}
const reportKeys=[5,6,7,8,10,11,13,14,15,16,20].map(i=>fields[i])
const reportHeads=['Скважина','Частота, Гц','Ток, А','Загрузка / защита, %','ТМС давл., атм','ТМС темп., °C','Изоляция, кОм','cos φ','Активная мощ., кВт','Вых. напр., В','Работа × простой (мин × мин)','Примечание']
function reportRows(){
 return wells('Замер').map(w=>{
  const r=daily(w),s=statusEvent(w)?.Состояние||r.Состояние
  const notes=[s&&s!='В работе'?s:'',r.Примечание,...get('Заметка').filter(x=>x.w==w&&x.date==date).map(x=>x.Текст)]
  const [f,i,l,a,pr,t,res,power,u,prog]=reportKeys.map(key=>r[key]||'')
  return [w,f,i,l||a?(l||'—')+'/'+(a||'—'):'',pr,t,res,'',power,u,prog,notes.filter(Boolean).join(' · ')]
 })
}
function compact(){return table(reportHeads,reportRows().map(row=>row.map(v=>esc(v||'—'))))}
function enterReport(){
 const ws=wells('Замер')
 if(!ws.length)return alert('Сначала добавьте добывающие скважины')
 const grid=table(['Скв.',...reportKeys],ws.map(w=>{
  const r=daily(w)
  return [esc(w)+(isDown(statusEvent(w))?'<br>'+statusChip(w,true):''),...reportKeys.map((key,i)=>
   '<input aria-label="'+esc(w+' '+key)+'" '+(i<6||i==7||i==8?'inputmode="decimal" ':'')+'value="'+esc(r[key])+'">')]
 }))
 modal('Рапорт · куст '+k+' · '+date.split('-').reverse().join('.'),
 '<small>Заполните нужные строки. Пролистайте вправо до примечаний. Загрузку и ЗСП вносите отдельно. Косинус не нужен.</small><div class="batch">'+grid+'</div>',async()=>{
  const changes=[]
  for(const [index,tr] of [...dlg.querySelectorAll('tbody tr')].entries()){
   const w=ws[index],entry={type:'Замер',w,k,date}
   let changed=false
   for(const [j,el] of [...tr.querySelectorAll('input')].entries()){
    const v=el.value.trim()
    if(v===el.defaultValue)continue
    if(el.inputMode=='decimal'&&v&&!/^-?\d+([.,]\d+)?$/.test(v)){
     el.focus();return alert('Проверьте '+reportKeys[j]+' по скважине '+w)
    }
    entry[reportKeys[j]]=v
    changed=true
   }
   if(changed)changes.push(entry)
  }
  if(changes.length)await save(changes)
  else dlg.close()
  shortReport=true
  go(k,'Рапорт')
 })
}
// Store UTF-8 OOXML parts without compression so export also works offline.
function reportZip(parts){
 const enc=new TextEncoder(),body=[],central=[]
 const le=(n,size=4)=>Array.from({length:size},(_,i)=>(n>>>(8*i))&255),word=n=>le(n,2)
 let offset=0
 for(const [path,xml] of Object.entries(parts)){
  const name=enc.encode(path),bytes=enc.encode(xml)
  let crc=-1
  for(const byte of bytes){
   crc^=byte
   for(let j=0;j<8;j++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)
  }
  const common=[20,0,0,0,0,0,0,0,33,0,...le(~crc),...le(bytes.length),...le(bytes.length),...word(name.length),0,0]
  const header=new Uint8Array([80,75,3,4,...common,...name])
  body.push(header,bytes)
  central.push(80,75,1,2,20,0,...common,...Array(10).fill(0),...le(offset),...name)
  offset+=header.length+bytes.length
 }
 const count=word(body.length/2)
 return new Blob([...body,new Uint8Array(central),new Uint8Array([80,75,5,6,0,0,0,0,...count,...count,...le(central.length),...le(offset),0,0])],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})
}
function excelReport(){
 const lines=reportRows()
 if(!lines.length)return alert('Нет добывающих скважин')
 if(!lines.some(row=>row.slice(1).some(Boolean))&&!confirm('Замеров нет. Скачать пустой бланк?'))return
 const ns='http://schemas.openxmlformats.org/',sheetNS=ns+'spreadsheetml/2006/main',rel=ns+'officeDocument/2006/relationships'
 const types='application/vnd.openxmlformats-officedocument.spreadsheetml.'
 const links=items=>'<Relationships xmlns="'+ns+'package/2006/relationships">'+items.map(([t,path],i)=>'<Relationship Id="r'+i+'" Type="'+rel+'/'+t+'" Target="'+path+'"/>').join('')+'</Relationships>'
 const widths=[13,11,10,15,12,12,13,8,14,12,19,26]
 const cell=(value,j,n,style)=>{
  const ref=String.fromCharCode(65+j)+n
  const numeric=[1,2,4,5,6,8,9].includes(j)&&/^-?\d+([.,]\d+)?$/.test(value)
  const text=esc(value).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'')
  return '<c r="'+ref+'" s="'+style+'" '+(numeric?'t="n"><v>'+num(value)+'</v>':'t="inlineStr"><is><t xml:space="preserve">'+text+'</t></is>')+'</c>'
 }
 const row=(n,h,content)=>'<row r="'+n+'" ht="'+h+'" customHeight="1">'+content+'</row>'
 const title=row(1,32,cell('Куст № '+k,0,1,3)+cell(date.split('-').reverse().join('.'),9,1,4))
 const grid=[reportHeads,...lines].map((line,i)=>row(i+2,i?Math.min(400,22*Math.ceil((line[11].length+1)/22)):48,line.map((v,j)=>cell(v,j,i+2,i?1:2)).join(''))).join('')
 const cols=widths.map((w,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>').join('')
 const formats=[[0,0,'center'],[0,1,'center'],[1,1,'center'],[2,0,'left'],[0,0,'right']].map(([f,b,a])=>'<xf numFmtId="0" fontId="'+f+'" fillId="0" borderId="'+b+'" xfId="0" applyAlignment="1" applyFont="1" applyBorder="1"><alignment horizontal="'+a+'" vertical="center" wrapText="1"/></xf>').join('')
 const edges=['left','right','top','bottom'].map(e=>'<'+e+' style="thin"/>').join('')
 const file=reportZip({
  '[Content_Types].xml':'<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="'+types+'sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="'+types+'styles+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="'+types+'worksheet+xml"/></Types>',
  '_rels/.rels':links([['officeDocument','xl/workbook.xml']]),
  'xl/workbook.xml':'<workbook xmlns="'+sheetNS+'" xmlns:r="'+rel+'"><sheets><sheet name="Рапорт" sheetId="1" r:id="r0"/></sheets></workbook>',
  'xl/_rels/workbook.xml.rels':links([['worksheet','worksheets/sheet1.xml'],['styles','styles.xml']]),
  'xl/styles.xml':'<styleSheet xmlns="'+sheetNS+'"><fonts count="3"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="10"/><name val="Arial"/></font><font><sz val="17"/><name val="Arial"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="2"><border/><border>'+edges+'</border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="5">'+formats+'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>',
  'xl/worksheets/sheet1.xml':'<worksheet xmlns="'+sheetNS+'"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0"><pane xSplit="1" ySplit="2" topLeftCell="B3" activePane="bottomRight" state="frozen"/></sheetView></sheetViews><cols>'+cols+'</cols><sheetData>'+title+grid+'</sheetData><mergeCells count="2"><mergeCell ref="A1:I1"/><mergeCell ref="J1:L1"/></mergeCells><pageMargins left="0.25" right="0.25" top="0.4" bottom="0.4" header="0.2" footer="0.2"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>'
 })
 const a=document.createElement('a')
 a.href=URL.createObjectURL(file)
 a.download='Рапорт-'+k+'-'+date+'.xlsx'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function input(f,v='',options,required=false){let name=' name="'+esc(f)+'" '+(required?'required':'')
 return options?'<select'+name+'>'+options.map(o=>'<option '+(o==v?'selected':'')+'>'+esc(o)+'</option>').join('')+'</select>':'<input'+name+' value="'+esc(v)+'">'}
function form(fs,r={}){return '<div class="grid">'+fs.map(f=>'<label>'+esc(f=='w'?'Скважина':f)+input(f,r[f],f==S?['Уточнить',...states.slice(0,-1)]:null,f=='w'||f=='Уровень'||f=='Реагент'||f=='Объём, л')+'</label>').join('')+'</div>'}
function edit(w='',type='Замер'){
 let a=type=='Замер',r=w?(a?daily(w):{w,БГ:archive().find(r=>r.w==w)?.БГ||'',...last(type,w)}):{},ag=get('АГЗУ').filter(x=>x.date==date&&x.Давление&&(assigned(w)?x['Номер АГЗУ']==assigned(w):agzus().length<=1)).at(-1)
 modal(type+' · '+date,(a?'<p>Давления в ат • ρ = 0,871 г/см³</p>'+(ag?btn('Подставить Рзат '+ag.Давление+' и Рбуф '+(+ag.Давление+1),'pressure('+Number(ag.Давление)+')'):'')+'<p id="calc"></p>':'')+form(['w',...a?fields.filter(f=>!data.canStop||f!='Состояние'):pf],r),v=>save([{...v,k,date,type}]))
 if(w)dlg.querySelector('input[name=w]').readOnly=true
 if(a){let f=dlg.querySelector('form');f.oninput=()=>$('#calc').textContent='Ндин по вертикали, м • '+(level(Object.fromEntries(new FormData(f)))||'проверьте Нсп, Рзат, Рпр и удлинение');f.oninput()}
}
function pressure(v){let f=dlg.querySelector('form');f.elements[z].value=v;f.elements[buf].value=v+1;f.oninput()}
function eventForm(type,unit=''){
 if(type=='БГ'&&bgInfo()?.count===0)return
 let fs=type=='АГЗУ'?['Номер АГЗУ','Давление']:type=='БГ'?['Номер БГ']:type=='Закачка'?['w','Реагент','Объём, л']:type=='Рапорт'?[]:['Номер аппарата','Скважина','Уровень','Единица']
 modal(type+' · '+date,form(fs,{Единица:'см'})+(type=='АГЗУ'?'<p id="hint"></p>':'')+'<label>Событие или замечание<textarea name="Текст" rows="3"></textarea></label>',v=>{
 if(type=='АГЗУ'&&v.Давление){if(!(num(v.Давление)>=0&&Number.isFinite(num(v.Давление))))return alert('Проверьте давление');v.Давление=String(num(v.Давление))}
 if(!v.Текст.trim()&&!v.Давление&&!v.Уровень&&!v.Реагент)return alert('Опишите событие')
 if(v.Скважина){v.w=v.Скважина;delete v.Скважина}
 save([{...v,k,type,date}])})
 if(type=='БГ'&&bgInfo()){
  const field=dlg.querySelector('[name="Номер БГ"]')
  field.value=unit
  field.readOnly=true
 }
 if(type=='АГЗУ'&&agzus().length){
  const select=document.createElement('select')
  select.name='Номер АГЗУ'
  select.required=true
  select.add(new Option('Выберите установку',''))
  for(const n of agzus())select.add(new Option(unitName(n),n))
  select.value=unit||(agzus().length===1?agzus()[0]:'')
  dlg.querySelector('[name="Номер АГЗУ"]').replaceWith(select)
 }
 if(type=='АГЗУ')dlg.querySelector('[name=Давление]').oninput=e=>{let v=num(e.target.value);$('#hint').textContent=isFinite(v)?'Ориентировочно, ат • Рзат '+v+' / Рбуф '+(v+1)+'. Проверьте при замере.':''}
}
function walk(){return '<h2>Обход куста</h2><p>Галочка подтверждает наличие ЛП. Для отсутствующей площадки выберите «Нет». ГК по умолчанию считается работающим только при состоянии «В работе».</p>'+table(['Скв.','ЛП есть','ЛП','Греющий кабель'],wells('Замер').map(w=>{let r=last('Обход',w);return [esc(w),'<input type="checkbox" '+(r.ЛП=='Есть'?'checked':'')+' onchange="this.closest(\'tr\').querySelector(\'select\').value=this.checked?\'Есть\':\'Нет\'">',input('ЛП',r.ЛП,['Нет данных','Есть','Нет']).replace('<select','<select onchange="this.closest(\'tr\').querySelector(\'input\').checked=this.value==\'Есть\'"'),input('ГК',r.ГК,['','Работает','Не греет','Нужна замена','Отключён'])]}))+(chem?'':btn('Сохранить обход','saveWalk()','yellow'))}
function saveWalk(){let a=[];for(let tr of document.querySelectorAll('tbody tr')){let w=tr.cells[0].textContent,[l,g]=tr.querySelectorAll('select'),r=last('Обход',w);if((r.ЛП||'Нет данных')!=l.value||(r.ГК||'')!=g.value)a.push({k,w,date,type:'Обход',ЛП:l.value,ГК:g.value})}if(a.length)save(a).then(()=>alert('Обход сохранён'));else alert('Изменений нет')}
let shortReport=false
function report(){let a=get().filter(x=>['Заметка','АГЗУ','БГ','УДЭ','БРХ','Закачка','Рапорт','Обход','Состояние'].includes(x.type)&&x.date==date),old=new Map()
 for(let x of get().filter(x=>['УДЭ','БРХ'].includes(x.type)))old.set([x.type,x.w,x['Номер аппарата']].join('/'),x)
 return '<section id="paper"><h2>Суточный рапорт • Куст '+k+' • '+date+'</h2><small>Черновик • ППД только за выбранную дату. Проверьте данные перед передачей.</small>'+(shortReport?compact():matrix(true))+ppd(true)+'<h2>События и химическая обработка</h2>'+log(a.reverse())+'<h2>Последние уровни до этой даты</h2>'+log([...old.values()].filter(x=>x.date!=date))+'</section>'}
function download(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['<!doctype html><meta charset=utf-8><style>body{font:14px Arial}table{border-collapse:collapse}td,th{border:1px solid #999;padding:5px}th{background:#ffcf20}@page{size:A3 landscape}@media print{td,th{font-size:9px;padding:3px}}</style>',$('#paper').outerHTML],{type:'text/html'}));a.download='Рапорт-'+k+'-'+date+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function scan(){
 modal('Импорт с фото','<p>Для распознавания снимок передаётся в OpenAI. Загружайте только разрешённые материалы.</p>'+input('kind',tab=='ППД'?'ППД':'Замер',['Замер','ППД'])+'<p><input type=file accept="image/*" id="photo"></p><img class="preview"><p id="msg"></p>'+(data.scan?btn('Передать и распознать','recognize()','yellow'):'Автораспознавание в демоверсии выключено. Доступен ручной ввод по снимку.')+btn('Ввести по фото','review([{}])')+'<div id="review"></div>')
 $('#photo').onchange=e=>{if(e.target.files[0])$('.preview').src=URL.createObjectURL(e.target.files[0]);$('#review').innerHTML=''}
}
const schema=()=>['Куст','Скважина',...$('[name=kind]').value=='Замер'?fields.filter(f=>!data.canStop||f!='Состояние'):pf]
async function recognize(){
 let file=$('#photo').files[0];if(!file)return alert('Выберите фото')
 let img=$('.preview');await img.decode();let c=document.createElement('canvas'),s=Math.min(1,3000/Math.max(img.naturalWidth,img.naturalHeight));c.width=img.naturalWidth*s;c.height=img.naturalHeight*s;c.getContext('2d').drawImage(img,0,0,c.width,c.height)
 let msg=$('#msg');msg.textContent='Распознавание…'
 try{let a=await api('scan',{k,fields:schema(),states,photo:c.toDataURL('image/jpeg',.92)});if(!a.length)throw Error('Строк не найдено');review(a)}finally{msg.textContent=''}
}
function review(a){
 let fs=schema(),type=$('[name=kind]').value
 $('#review').innerHTML='<p>Сверьте с фото. Отметьте строки для записи на '+date+'. Пустые ячейки сохраняют прежние значения. Снимите галочки с ненужных столбцов.</p><details><summary>Выбор столбцов</summary>'+fs.slice(2).map(f=>'<label><input style="display:inline;width:auto" type=checkbox checked>'+esc(f)+'</label>').join('')+'</details>'+table(['Взять',...fs],a.map(r=>['<input type=checkbox>',...fs.map(f=>input(f,r[f]??(f=='Куст'?k:''),f==S?['Уточнить',...states.slice(0,-1)]:null))]))+btn('+ Строка','extra()')+btn('Подтвердить импорт','commitPhoto()','yellow')
 $('[name=kind]').onchange=()=>$('#review').innerHTML=''
 window.extra=()=>{let b=$('#review tbody'),tr=b.rows[0].cloneNode(true);for(let i of tr.querySelectorAll('input,select')){if(i.type=='checkbox')i.checked=false;else if(i.name!='Куст')i.value=i.tagName=='SELECT'?'Уточнить':''}b.append(tr)}
 window.commitPhoto=async()=>{
 let list=[],cols=[...document.querySelectorAll('#review details input')]
 for(let tr of document.querySelectorAll('#review tbody tr')){if(!tr.querySelector('input').checked)continue
 let [n,w,...vs]=[...tr.querySelectorAll('[name]')].map(i=>i.value.trim())
 n=norm(n)
 if(!data.pads.includes(n))return alert('Куст '+n+' не закреплён за вами. Проверьте номер или снимите отметку.')
 let old=get(type,n).filter(x=>x.w==w&&(type=='ППД'||x.date==date)).at(-1)||{}
 let obj={...old,type,k:n,w,date};delete obj.sample
 vs.forEach((v,i)=>{if(v&&cols[i].checked)obj[fs[i+2]]=v})
 if(type=='ППД'&&!obj[S])obj[S]='Уточнить'
 list.push(obj)}
 if(!list.length)return alert('Отметьте строки')
 if(confirm('Сохранить строк: '+list.length+'?')){await save(list);go(list[0].k,type=='ППД'?type:'Рапорт')}}
}
navigator.serviceWorker?.register('./sw.js')
refresh().catch(()=>login())
