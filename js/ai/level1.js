// ai/level1.js - bộ não DỄ: chỉ đếm quân, hay đi bừa, không biết khai cuộc
const ev1=b=>{let v=0;for(const p of b)if(p)v+=(isW(p)?1:-1)*V[p.toLowerCase()];return v};
AI[1]={ten:'Dễ',mota:'Hay đi bừa, chỉ nhìn trước 1 nước, không biết khai cuộc.',bookPlies:0,
 chon(s,ply){const L=legal(s);if(Math.random()<.25)return L[Math.random()*L.length|0];return best(s,1,500,80,ev1)}};
