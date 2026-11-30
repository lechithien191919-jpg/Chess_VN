// menu.js - trang chủ, menu chọn bot, chuyển màn hình
const KEY='covua-cfg';let pref={level:2,color:'w',time:0};
try{Object.assign(pref,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const scr=n=>{$('home').hidden=n!=='home';$('game').hidden=n!=='game'};
function route(){if(location.hash==='#game'&&playing)scr('game');else{if(playing)stopGame();scr('home')}}
function begin(c){$('bm').hidden=true;startGame(c);if(location.hash==='#game')route();else location.hash='#game'}
// dựng menu chọn độ thông minh từ bảng AI
$('lv').innerHTML=[1,2,3,4].map(i=>'<label class="lc"><input type="radio" name="lv" value="'+i+'"'+(pref.level===i?' checked':'')+'><b>'+AI[i].ten+'</b><span>'+AI[i].mota+'</span></label>').join('');
$('cl').value=pref.color;$('tm').value=pref.time;
$('lg').innerHTML=['s','g','v','o','b','x'].map(k=>'<div>'+bdg(k)+' '+R[k].n+'</div>').join('');
$('bbot').onclick=()=>{$('bm').hidden=false};
$('bc').onclick=()=>{$('bm').hidden=true};
$('bm').onclick=e=>{if(e.target===$('bm'))$('bm').hidden=true};
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('bm').hidden=true});
$('bs').onclick=()=>{const level=+document.querySelector('input[name=lv]:checked').value,color=$('cl').value,time=+$('tm').value;
 pref={level,color,time};try{localStorage.setItem(KEY,JSON.stringify(pref))}catch(e){}
 begin({mode:1,level,color,time})};
$('b2').onclick=()=>begin({mode:0,level:0,color:'w',time:0});
$('hm').onclick=()=>{if(!mv.length||confirm('Về trang chủ? Ván đang chơi sẽ bị hủy.'))location.hash='#home'};
window.addEventListener('hashchange',route);
route();
setTimeout(buildBook,300); // dựng bảng khai cuộc lúc rảnh để ván đầu không bị chậm
