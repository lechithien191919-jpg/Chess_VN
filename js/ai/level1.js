// ai/level1.js - bộ não DỄ: chỉ đếm quân, hay đi bừa, chỉ biết 2 nước khai cuộc đầu
const ev1=b=>{let v=0;for(const p of b)if(p)v+=(isW(p)?1:-1)*V[p.toLowerCase()];return v};
AI[1]={ten:'Dễ',mota:'Hay đi bừa, nhìn trước 1 nước, chỉ biết 2 nước khai cuộc đầu.',bookPlies:4,
 chon(s,ply){const b=ply<this.bookPlies&&nuocSach(s);if(b)return b;const L=legal(s);if(Math.random()<.25)return L[Math.random()*L.length|0];return best(s,1,500,80,ev1)}};
