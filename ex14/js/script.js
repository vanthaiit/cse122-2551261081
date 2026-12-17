const kyQuanList = [
  {
    ten: "1. Vịnh Hạ Long",
    anh: "images/1-vinh-ha-long.jpg",
    alt: "Vịnh Hạ Long",
    moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
  },
  {
    ten: "2. Hang Sơn Đoòng",
    anh: "images/2-hang-son-doong.jpg",
    alt: "Hang Sơn Đoòng",
    moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
  },
  {
    ten: "3. Thác Bản Giốc",
    anh: "images/3-thac-ban-gioc.jpg",
    alt: "Thác Bản Giốc",
    moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
  },
  {
    ten: "4. Fansipan",
    anh: "images/4-fansipan.jpg",
    alt: "Đỉnh Fansipan",
    moTa: '"Mái nhà Đông Dương", cao 3.147 m, thuộc Lào Cai.',
  },
  {
    ten: "5. Đồng bằng sông Cửu Long",
    anh: "images/5-mekong.jpg",
    alt: "Đồng bằng sông Cửu Long",
    moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
  },
  {
    ten: "6. Động Phong Nha",
    anh: "images/6-dong-phong-nha.jpg",
    alt: "Động Phong Nha",
    moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
  },
];

function taoTheKyQuan(kyQuan) {
  const article = document.createElement("article");
  article.className = "the";

  const img = document.createElement("img");
  img.src = kyQuan.anh;
  img.alt = kyQuan.alt;

  const h2 = document.createElement("h2");
  h2.textContent = kyQuan.ten;

  const p = document.createElement("p");
  p.textContent = kyQuan.moTa;

  article.append(img, h2, p);
  return article;
}

function renderKyQuan(danhSach) {
  const luoi = document.getElementById("luoi-ky-quan");
  if (!luoi) return;

  const fragment = document.createDocumentFragment();
  for (const kyQuan of danhSach) {
    fragment.appendChild(taoTheKyQuan(kyQuan));
  }

  luoi.replaceChildren(fragment);
}

renderKyQuan(kyQuanList);
