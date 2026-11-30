// ai/level4.js - bộ não RẤT KHÓ: nhìn sâu dần (tối đa 6 nước, tới 6 giây) + tìm thêm nước ăn quân ở cuối nhánh
AI[4]={ten:'Rất khó',mota:'Nhìn sâu tới 6 nước, tính cả chuỗi ăn quân, mỗi nước nghĩ tới 6 giây.',bookPlies:12,
 chon(s,ply){const b=ply<this.bookPlies&&nuocSach(s);return b||best(s,6,6000,2,evKho,1)}};
