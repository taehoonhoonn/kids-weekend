(function(){
var $=function(q){return document.querySelector(q)},B=document.body.dataset,ROOT=B.root,D,S={gu:B.gu||'',day:'',cat:'all',by:0,free:0,io:0,near:0,tab:'home'},pos=null,fav=[],map,layer;
var C={cafe:['🧸','키즈카페','#FFE3DB'],'체험':['🎨','체험','#E3EDFF'],'전시':['🖼️','전시','#EFE6FF'],'공연':['🎭','공연','#FFE4F0'],'자연':['🌳','자연','#DFF3E2'],'놀이':['🛝','놀이','#FFF0C2'],'축제':['🎪','축제','#FFE6CC'],signup:['📝','미리 신청','#E1F5EE']};
try{var v=JSON.parse(localStorage.getItem('st')||'{}');if(!S.gu&&v.gu)S.gu=v.gu;S.by=v.by||0;fav=JSON.parse(localStorage.getItem('fav')||'[]')}catch(e){}
function save(){try{localStorage.setItem('st',JSON.stringify({gu:S.gu,by:S.by}));localStorage.setItem('fav',JSON.stringify(fav))}catch(e){}}
function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function sum(d){return d&&d.rounds?d.rounds.reduce(function(a,b){return a+b},0):0}
function open_(i){return['토','일'].filter(function(d){return(!S.day||S.day===d)&&!past(d)&&i.seats&&sum(i.seats[d])>0})}
function ageOk(i){if(!S.by)return true;if(i.born)return S.by>=i.born[0]&&S.by<=i.born[1];if(!i.a)return true;var y=+D.weekend[0].slice(0,4),lo=Math.max(0,(y-S.by)*12-1),hi=(y-S.by)*12+11;return hi>=i.a[0]&&(i.a[1]==null||lo<i.a[1])}
function ok(i,noCat){
 if(!noCat&&S.cat!=='all'&&(S.cat==='signup'?i.t!=='signup':S.cat==='cafe'?i.t!=='cafe':(i.t!=='event'||i.c!==S.cat)))return false;
 if(S.day&&i.t==='event'&&i.d&&i.d.indexOf(S.day)<0)return false;
 if(S.day&&i.t==='cafe'&&i.seats&&i.seats[S.day]&&i.seats[S.day].closed)return false;
 if(S.free&&i.f!==true)return false;if(S.io&&i.io!=='실내')return false;return ageOk(i)}
function km(a,b){var r=Math.PI/180,x=(b[1]-a[1])*r*Math.cos((a[0]+b[0])/2*r),y=(b[0]-a[0])*r;return Math.sqrt(x*x+y*y)*6371}
function ctr(){return S.near&&pos?pos:S.gu?D.center[S.gu]:null}
function sort(L){var c=ctr();return L.map(function(i){var k=c&&i.g?km(c,i.g):99;if(!S.near&&S.gu&&i.gu===S.gu)k=-1;return[i,k]}).sort(function(a,b){
 var p=function(x){var i=x[0];return i.t==='cafe'?(open_(i).length?0:1):i.t==='event'?(gone(i)?2:i.d?0:1):0};
 return p(a)-p(b)||(a[1]-b[1])||(a[0].e||'').localeCompare(b[0].e||'')}).map(function(x){return x[0]})}
function where(i){var s=i.gu;if(S.near&&pos&&i.g)s+=' · '+km(pos,i.g).toFixed(1)+'km';return s}
function gone(i){return i.t==='event'&&!!i.d&&i.d.length>0&&i.d.every(past)}/* 운영 요일이 모두 지난 행사(일요일에 보는 토요일만 행사) */
function past(d){var t=new Date(),w=D.weekend[d==='토'?0:1],y=t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2);return w<y}
function st(i,d){var x=i.seats&&i.seats[d];if(past(d))return'<div>'+d+'<strong>지남</strong></div>';if(!x)return'<div>'+d+'<strong>확인 필요</strong></div>';if(x.closed)return'<div>'+d+'<strong>휴관</strong></div>';if(!x.rounds)return'<div>'+d+'<strong>개인 없음</strong></div>';var n=sum(x);return'<div'+(n?' class="y"':'')+'>'+d+'<strong>'+(n?n+'자리':'마감')+'</strong></div>'}
function age(i){if(i.at)return i.at;if(!i.a)return'나이 확인 필요';var f=function(m){return m<24||m%12?m+'개월':m/12+'세'};var a=i.a;if(!a[0]&&a[1]==null)return'전 연령';if(a[1]==null)return f(a[0])+'부터';if(!a[0])return f(a[1])+' 미만';return a[1]<=36?a[0]+'~'+(a[1]-1)+'개월':Math.floor(a[0]/12)+'~'+(Math.ceil(a[1]/12)-1)+'세'}
function cafe(i){return'<button class="cafe" data-i="'+i.id+'"><b>'+E(i.n)+'</b><small>'+E(where(i))+' · '+E(age(i))+'</small><div class="st">'+st(i,'토')+st(i,'일')+'</div></button>'}
function ph(i){var c=C[i.c]||C['체험'];return'<span class="ph" style="--k:'+c[2]+'"><em>'+c[0]+'</em>'+(i.img?'<img loading="lazy" referrerpolicy="no-referrer" src="'+E(i.img)+'" alt="" style="position:relative" onerror="this.remove()">':'')+'<span class="tl'+(i.f?' fr':'')+'">'+(i.f===true?'무료':i.f===false?'유료':'요금 확인')+'</span></span>'}
function ev(i){return'<button class="ev" data-i="'+i.id+'">'+ph(i)+'<b>'+E(i.n)+'</b><small>'+E(where(i))+' · '+E(age(i))+'</small><small class="'+(i.d&&!gone(i)?'dy':'q')+'">'+(i.d?i.d.join('·')+'요일 운영'+(gone(i)?' · 이번 주는 지남':''):'요일 확인 필요')+'</small></button>'}
function su(i){var c=C[i.c]||C.signup,n=new Date(),s=i.su[0]?new Date(i.su[0].replace(' ','T')+'+09:00'):null,soon=s&&s>n;return'<button class="li" data-i="'+i.id+'"><span class="ic" style="--k:'+c[2]+'">'+c[0]+'</span><span><b>'+E(i.n)+'</b><small>'+E(where(i))+' · '+E(age(i))+'</small></span><span class="dd">'+(soon?md(i.su[0])+' 접수 시작':'접수 중')+'</span></button>'}
function md(s){return+s.slice(5,7)+'/'+ +s.slice(8,10)}
// 마감일: 주말의 해나 보는 날의 해와 다르면 연도를 붙인다(12/30 에 "12/31까지"가 내일 마감으로 읽히지 않게)
function mdy(s){var y=s.slice(0,4);return(y===D.weekend[0].slice(0,4)&&+y===new Date().getFullYear()?'':y+'/')+md(s)}
function dr(i){return i.t==='cafe'?cafe(i):i.t==='signup'?su(i):ev(i)}
function wrap(L){if(!L.length)return'';return L[0].t==='cafe'?'<div class="one">'+L.map(cafe).join('')+'</div>':L[0].t==='signup'?L.map(su).join(''):'<div class="grid">'+L.map(ev).join('')+'</div>'}
var NONE='<div class="none">고른 조건에 맞는 곳이 없어요.<button data-reset>조건 모두 풀기</button></div>';
function home(){var L=D.items.filter(function(i){return ok(i)}),h='',t=S.gu||'서울';
 if(S.cat!=='all'){L=sort(L);var here=L.filter(function(i){return S.gu&&!S.near&&i.gu===S.gu}),rest=L.filter(function(i){return here.indexOf(i)<0});
  if(!L.length)return NONE;var m=S.cat==='cafe'?'<p class="hint">남은 자리는 '+E(D.seatsAt)+' 기준이에요. 그 사이 마감될 수 있어요.</p>':'';
  return(here.length?'<h2>'+E(S.gu)+' '+here.length+'곳</h2>'+m+wrap(here):m)+(rest.length?'<h2>'+(here.length||(S.gu&&!S.near)?'가까운 순서로 더 보기':S.near?'내 주변':'서울 전체')+' '+rest.length+'곳</h2>'+wrap(rest):'')}
 var c=sort(L.filter(function(i){return i.t==='cafe'&&open_(i).length})),e=sort(L.filter(function(i){return i.t==='event'})),u=sort(L.filter(function(i){return i.t==='signup'}));
 if(!c.length&&!e.length&&!u.length)return NONE;
 if(c.length)h+='<h2>자리 남은 키즈카페<button data-cat="cafe">전체 보기</button></h2><p class="hint">'+E(D.seatsAt)+' 기준'+(S.near?' · 내 위치에서 가까운 순':S.gu?' · '+E(t)+'에서 가까운 순':'')+'</p><div class="row">'+c.slice(0,12).map(cafe).join('')+'</div>';
 var fr=D.items.filter(function(i){return i.t==='event'&&i.f===true&&i.io==='실내'}).length;/* seo.py 의 /free/ 와 같은 조건(서울 전체), 0이면 그 페이지는 비어 있으므로 숨김 */
 var fg=S.gu&&D.slug&&D.slug[S.gu]?D.items.filter(function(i){return i.t==='event'&&i.f===true&&i.io==='실내'&&i.gu===S.gu}).length:0;/* 고른 구에 있으면 /free/ 의 그 구 제목으로 바로 */
 if(fr)h+='<a class="fr" href="/free/'+(fg?'#'+D.slug[S.gu]:'')+'"><b>🏛️ 서울 무료 실내 행사 '+fr+'개 모아 보기'+(fg?' <i>('+E(S.gu)+' '+fg+'개)</i>':'')+'</b><span>›</span></a>';
 var eg=e.filter(gone).length;/* 운영 요일이 모두 지난 행사는 숫자에서 빼고 맨 아래에 둠 */
 if(e.length)h+='<h2>이번 주말 갈 만한 곳 '+(e.length-eg)+'</h2><p class="hint">'+(S.near?'내 위치에서 가까운 순이에요':S.gu?E(t)+'에서 가까운 순이에요':'운영 요일이 확인된 곳부터 보여드려요')+(eg?' · 이번 주 운영이 끝난 '+eg+'곳은 맨 아래에 있어요':'')+'</p><div class="grid">'+e.slice(0,S.more||12).map(ev).join('')+'</div>'+(e.length>(S.more||12)?'<div class="none" style="padding:0;background:none"><button data-more>더 보기</button></div>':'');
 if(u.length)h+='<h2>미리 신청하세요<button data-cat="signup">전체 보기</button></h2>'+u.slice(0,6).map(su).join('');return h}
function draw(){var m=$('#list'),h;if(S.day&&past(S.day))S.day='';$('#map').hidden=S.tab!=='map';$('.old').hidden=!(new Date()>new Date(D.weekend[1]+'T23:59:59+09:00'));
 if(S.tab==='fav'){var L=D.items.filter(function(i){return fav.indexOf(i.id)>=0});h=L.length?'<h2>찜한 곳 '+L.length+'</h2>'+['cafe','event','signup'].map(function(t){return wrap(L.filter(function(i){return i.t===t}))}).join(''):'<div class="none">아직 찜한 곳이 없어요.<br>마음에 드는 곳을 열어 찜을 눌러 보세요.</div>'}
 else if(S.tab==='map'){h='';pins()}else h=home();m.innerHTML=h;
 $('#loc').textContent=S.near?'내 주변':S.gu||'서울 전체';var k=$('.kid');k.classList.toggle('on',!!S.by);$('#kid').textContent=S.by?S.by+'년생':'아이 나이';
 document.querySelectorAll('[data-day]').forEach(function(b){b.setAttribute('aria-pressed',S.day===b.dataset.day);b.disabled=!!b.dataset.day&&past(b.dataset.day)});document.querySelectorAll('.cats [data-cat]').forEach(function(b){b.setAttribute('aria-pressed',S.cat===b.dataset.cat)});
 ['free','io','near'].forEach(function(x){$('[data-t='+x+']').setAttribute('aria-pressed',!!S[x])});document.querySelectorAll('nav button').forEach(function(b){b.dataset.tab===S.tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
 $('.cats').hidden=S.tab==='fav';$('.tog').hidden=S.tab==='fav'}
function pins(){var go=function(){if(!map){map=L.map('map');L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(map);layer=L.layerGroup().addTo(map)}
 layer.clearLayers();var A=D.items.filter(function(i){return i.g&&i.t!=='signup'&&ok(i)});A.forEach(function(i){var c=C[i.t==='cafe'?'cafe':i.c]||C['체험'];L.marker(i.g,{title:i.n,alt:i.n,icon:L.divIcon({className:'pin'+(i.t==='cafe'&&open_(i).length?' y':'')+(gone(i)?' gone':''),html:c[0],iconSize:[34,34]})}).on('click',function(){sheet(i)}).addTo(layer)});
 var c=ctr();map.invalidateSize();map.setView(c||[37.5505,126.99],c?13:11)};
 if(window.L)return setTimeout(go,0);var l=document.createElement('link');l.rel='stylesheet';l.href=ROOT+'vendor/leaflet.css';document.head.appendChild(l);var s=document.createElement('script');s.src=ROOT+'vendor/leaflet.js';s.onload=go;document.head.appendChild(s)}
function dlg(h){var d=$('dialog');d.innerHTML='<button class="x" data-x aria-label="닫기">✕</button>'+h;if(!d.open)d.showModal();d.scrollTop=0}
function rw(k,v){return v?'<dt>'+k+'</dt><dd>'+v+'</dd>':''}
function sheet(i){var h='',f=fav.indexOf(i.id)>=0,kq=i.g?'https://map.kakao.com/link/map/'+encodeURIComponent(i.n.replace(/,/g,' '))+','+i.g[0]+','+i.g[1]:'https://map.kakao.com/link/search/'+encodeURIComponent(i.p||i.n);
 if(i.t==='cafe'){var rd=function(d){var x=i.seats&&i.seats[d];return past(d)?'이미 지난 날이에요':!x?(i.nocal?'공개 예약 달력이 없어요 · 전화로 확인해 주세요':i.nocell&&i.nocell.indexOf(d)>=0?'예약 달력에 이날 날짜 칸이 없어요 · 예약 페이지나 전화로 확인':'예약 페이지에서 확인'):x.closed?'휴관':!x.rounds?'개인 회차 없음':'<div class="rs">'+x.rounds.map(function(n,j){return'<span'+(n?' class="y"':'')+'>'+(j+1)+'회 '+(n?n+'자리':'마감')+'</span>'}).join('')+'</div>'};
  h='<h3>'+E(i.n)+'</h3><p>서울형 키즈카페 · '+E(i.gu)+'</p><dl>'+rw('나이',E(i.at||'확인 필요')+(i.born?'<br><small>'+i.born[0]+'~'+i.born[1]+'년생</small>':''))+rw(md(D.weekend[0])+' 토',rd('토'))+rw(md(D.weekend[1])+' 일',rd('일'))+rw('주소',E(i.p))+rw('전화',i.tel?'<a href="tel:'+E(i.tel)+'" style="text-decoration:underline">'+E(i.tel)+'</a>':'')+rw('예약 오픈',i.op&&!(i.nocal&&i.tel)?'매주 화요일 '+i.op+'<br><small>'+E(i.gu)+' 기준 · 지점마다 다를 수 있어요</small>':'')+rw('알아두기',E(i.note||''))+'</dl><div class="rv">'+(i.nocal&&i.tel?'이 지점은 공개 예약 달력이 없어 남은 자리를 옮기지 못했어요. 지점에 전화로 확인해 주세요.':'남은 자리는 공식 예약 달력의 '+E(D.seatsAt)+' 숫자예요. 예약은 로그인해야 할 수 있어요.')+'</div>'}
 else{h=(i.img?'<img class="big" referrerpolicy="no-referrer" src="'+E(i.img)+'" alt="" onerror="this.remove()">':'')+'<h3'+(i.img?' style="margin-top:16px"':'')+'>'+E(i.n)+'</h3><p>'+E(i.x||'')+'</p><dl>'+(i.t==='signup'?rw('접수',md(i.su[0])+' '+E(i.su[0].slice(11))+' ~ '+md(i.su[1])+' '+E(i.su[1].slice(11))):rw('이번 주말',i.d?i.d.join('·')+'요일 운영':'운영 요일을 확인하지 못했어요'))+rw('시간',E(i.h||''))+rw('나이',E(age(i)))+rw('요금',i.f===true?'무료'+(i.fee&&!/^무료$/.test(i.fee)?' · '+E(i.fee):''):E(i.fee||(i.f===false?'유료':'확인 필요')))+rw('예약',E(i.b||''))+rw('장소',E(i.p)+' ('+E(i.gu)+')')+rw('기간',i.t==='event'&&i.e?mdy(i.e)+'까지':'')+'</dl>'+(i.t==='event'&&!i.d?'<div class="rv ask">공식 자료에 운영 요일이 없어요. 출발 전에 전화나 공식 페이지로 확인해 주세요.</div>':'<div class="rv">✓ '+md(i.rv)+'에 공식 자료와 대조해 검수했어요</div>')}
 h='<div class="sh">'+h+'<div class="act"><button data-fav="'+i.id+'">'+(f?'♥ 찜함':'♡ 찜')+'</button><button data-share="'+i.id+'">공유</button><a href="'+E(kq)+'" target="_blank" rel="noopener">지도</a></div><div class="act">'+(i.nocal&&i.tel?'<a class="p" href="tel:'+E(i.tel)+'">전화로 자리 확인하기</a>':'<a class="p" href="'+E(i.u)+'" target="_blank" rel="noopener">'+(i.t==='cafe'?'예약 페이지 열기':'공식 페이지 보기')+'</a>')+'</div></div>';dlg(h);history.replaceState(null,'','#i='+i.id)}
function region(){dlg('<div class="sh"><h3>어디로 갈까요?</h3><h4>서울</h4><div class="pk"><button data-gu="" aria-pressed="'+!S.gu+'">전체</button>'+D.gu.map(function(g){return'<button data-gu="'+g+'" aria-pressed="'+(S.gu===g)+'">'+g+'</button>'}).join('')+'</div><h4>준비 중인 지역</h4><div class="pk">'+D.soon.map(function(g){return'<span class="of">'+g+'</span>'}).join('')+'</div></div>')}
function kid(){var y=+D.weekend[0].slice(0,4),h='';for(var n=y;n>y-13;n--)h+='<button data-by="'+n+'" aria-pressed="'+(S.by===n)+'">'+n+'년</button>';dlg('<div class="sh"><h3>아이가 몇 년생인가요?</h3><p>들어갈 수 있는 곳만 보여드려요. 이 기기에만 저장돼요.</p><div class="pk"><button data-by="0" aria-pressed="'+!S.by+'">상관없음</button>'+h+'</div></div>')}
function find(id){return D.items.filter(function(i){return i.id===id})[0]}
function close_(){$('dialog').close()}
document.addEventListener('click',function(ev_){var b=ev_.target.closest('button');if(!b){if(ev_.target===$('dialog'))close_();return}if(!D)return;var d=b.dataset,top=0;
 if('x'in d)return close_();if(d.i)return sheet(find(d.i));if(b.id==='bl')return region();if(b.classList.contains('kid'))return kid();
 if(d.fav){var n=fav.indexOf(d.fav);n<0?fav.push(d.fav):fav.splice(n,1);b.textContent=n<0?'♥ 찜함':'♡ 찜';save();return draw()}
 if(d.share){var i=find(d.share),u=i.t==='cafe'||i.t==='event'?location.origin+'/'+i.t+'/'+i.id+'/':location.origin+location.pathname+'#i='+i.id;if(navigator.share)navigator.share({title:i.n,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){b.textContent='링크 복사됨'});return}
 if('gu'in d){S.gu=d.gu;S.near=0;close_();top=1}else if('by'in d){S.by=+d.by;close_()}else if('day'in d)S.day=d.day;else if(d.cat){S.cat=d.cat;S.more=0;top=1}else if(d.tab){S.tab=d.tab;top=1}else if('more'in d)S.more=(S.more||12)+18;
 else if('reset'in d){S.day='';S.cat='all';S.free=S.io=S.by=0}
 else if(d.t==='near'){if(S.near)S.near=0;else{if(!navigator.geolocation)return;b.textContent='위치 찾는 중';navigator.geolocation.getCurrentPosition(function(p){pos=[p.coords.latitude,p.coords.longitude];S.near=1;b.textContent='내 주변';draw()},function(){b.textContent='위치를 켜 주세요'},{timeout:10000});return}}
 else if(d.t)S[d.t]=S[d.t]?0:1;else return;save();draw();if(top)scrollTo(0,0)});
document.addEventListener('close',function(){history.replaceState(null,'',location.pathname)},true);
fetch(ROOT+'data.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){D=j;draw();var m=location.hash.match(/^#i=([\w-]+)$/),i=m&&find(m[1]);if(i)sheet(i)}).catch(function(){});
})();
