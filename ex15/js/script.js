const nutBamList = [
  { nhan: "C", loai: "xoa", hanhDong: "clear" },
  { nhan: "( )", loai: "phep-tinh", hanhDong: "ngoac" },
  { nhan: "%", loai: "phep-tinh", giaTri: "%" },
  { nhan: "÷", loai: "phep-tinh", giaTri: "÷" },

  { nhan: "7", loai: "so", giaTri: "7" },
  { nhan: "8", loai: "so", giaTri: "8" },
  { nhan: "9", loai: "so", giaTri: "9" },
  { nhan: "×", loai: "phep-tinh", giaTri: "×" },

  { nhan: "4", loai: "so", giaTri: "4" },
  { nhan: "5", loai: "so", giaTri: "5" },
  { nhan: "6", loai: "so", giaTri: "6" },
  { nhan: "−", loai: "phep-tinh", giaTri: "−" },

  { nhan: "1", loai: "so", giaTri: "1" },
  { nhan: "2", loai: "so", giaTri: "2" },
  { nhan: "3", loai: "so", giaTri: "3" },
  { nhan: "+", loai: "phep-tinh", giaTri: "+" },

  { nhan: "0", loai: "so nut-khong", giaTri: "0" },
  { nhan: ".", loai: "so", giaTri: "." },
  { nhan: "=", loai: "bang", hanhDong: "tinh" },
];

const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const banPhimEl = document.getElementById("ban-phim");

const TOAN_TU = ["+", "−", "×", "÷"];

let bieuThuc = "";
let daTinhXong = false;

function capNhatManHinh(ketQuaHienThi) {
  phepTinhEl.textContent = bieuThuc || "0";
  if (ketQuaHienThi !== undefined) {
    ketQuaEl.textContent = ketQuaHienThi;
  }
}

function dinhDangSo(giaTri) {
  if (!Number.isFinite(giaTri)) return "Lỗi";
  const lamTron = Math.round(giaTri * 1e10) / 1e10;
  return String(lamTron);
}

/* Bộ phân tích biểu thức toán học (+, -, *, /, %, ngoặc đơn) */
function tinhBieuThuc(chuoi) {
  const chuanHoa = chuoi
    .replaceAll("×", "*")
    .replaceAll("÷", "/")
    .replaceAll("−", "-")
    .replace(/\s+/g, "");

  if (!chuanHoa) return 0;

  let viTri = 0;

  function docBieuThuc() {
    let giaTri = docSoHang();
    while (viTri < chuanHoa.length) {
      const kyTu = chuanHoa[viTri];
      if (kyTu === "+") {
        viTri++;
        giaTri += docSoHang();
      } else if (kyTu === "-") {
        viTri++;
        giaTri -= docSoHang();
      } else {
        break;
      }
    }
    return giaTri;
  }

  function docSoHang() {
    let giaTri = docNhanTu();
    while (viTri < chuanHoa.length) {
      const kyTu = chuanHoa[viTri];
      if (kyTu === "*") {
        viTri++;
        giaTri *= docNhanTu();
      } else if (kyTu === "/") {
        viTri++;
        const mau = docNhanTu();
        if (mau === 0) throw new Error("Chia cho 0");
        giaTri /= mau;
      } else if (kyTu === "%") {
        viTri++;
        const tiepTheo = chuanHoa[viTri];
        if (tiepTheo !== undefined && /[\d.(]/.test(tiepTheo)) {
          const mau = docNhanTu();
          if (mau === 0) throw new Error("Chia cho 0");
          giaTri %= mau;
        } else {
          giaTri /= 100;
        }
      } else {
        break;
      }
    }
    return giaTri;
  }

  function docNhanTu() {
    const kyTu = chuanHoa[viTri];
    if (kyTu === "+") {
      viTri++;
      return docNhanTu();
    }
    if (kyTu === "-") {
      viTri++;
      return -docNhanTu();
    }
    if (kyTu === "(") {
      viTri++;
      const giaTri = docBieuThuc();
      if (chuanHoa[viTri] !== ")") throw new Error("Thiếu ngoặc đóng");
      viTri++;
      return giaTri;
    }

    const batDau = viTri;
    let daCoCham = false;
    while (viTri < chuanHoa.length) {
      const c = chuanHoa[viTri];
      if (c >= "0" && c <= "9") {
        viTri++;
      } else if (c === "." && !daCoCham) {
        daCoCham = true;
        viTri++;
      } else {
        break;
      }
    }

    if (batDau === viTri || chuanHoa.slice(batDau, viTri) === ".") {
      throw new Error("Biểu thức không hợp lệ");
    }

    return Number(chuanHoa.slice(batDau, viTri));
  }

  const ketQua = docBieuThuc();
  if (viTri < chuanHoa.length) {
    throw new Error("Biểu thức không hợp lệ");
  }
  return ketQua;
}

function layPhanTuCuoi() {
  const trimmed = bieuThuc.trimEnd();
  return trimmed[trimmed.length - 1] || "";
}

function themSoHoacCham(giaTri) {
  if (daTinhXong) {
    bieuThuc = "";
    daTinhXong = false;
  }

  if (giaTri === ".") {
    const phanSoHienTai = bieuThuc.split(/[+\-−×÷%()\s]/).pop();
    if (phanSoHienTai.includes(".")) return;
    if (!phanSoHienTai) {
      bieuThuc += layPhanTuCuoi() === ")" ? " × 0." : "0.";
      capNhatManHinh();
      return;
    }
  }

  if (layPhanTuCuoi() === ")") {
    bieuThuc += " × " + giaTri;
  } else {
    bieuThuc += giaTri;
  }
  capNhatManHinh();
}

function themToanTu(toanTu) {
  if (daTinhXong) {
    daTinhXong = false;
  }

  const cuoi = layPhanTuCuoi();
  if (!cuoi) {
    if (toanTu === "−") {
      bieuThuc = "−";
      capNhatManHinh();
    }
    return;
  }

  if (TOAN_TU.includes(cuoi)) {
    if (bieuThuc.trimEnd() === "−") return;
    bieuThuc = bieuThuc.trimEnd().slice(0, -1) + toanTu + " ";
  } else if (cuoi !== "(") {
    bieuThuc += ` ${toanTu} `;
  }
  capNhatManHinh();
}

function themPhanTram() {
  if (daTinhXong) {
    daTinhXong = false;
  }
  const cuoi = layPhanTuCuoi();
  if (!cuoi || TOAN_TU.includes(cuoi) || cuoi === "(") return;
  bieuThuc += "%";
  capNhatManHinh();
}

function xuLyNgoac() {
  if (daTinhXong) {
    bieuThuc = "";
    daTinhXong = false;
  }

  const soMo = (bieuThuc.match(/\(/g) || []).length;
  const soDong = (bieuThuc.match(/\)/g) || []).length;
  const cuoi = layPhanTuCuoi();

  if (soMo > soDong && (/[\d%)]/.test(cuoi))) {
    bieuThuc += ")";
  } else if (/[\d%)]/.test(cuoi)) {
    bieuThuc += " × (";
  } else {
    bieuThuc += "(";
  }
  capNhatManHinh();
}

function xoaTatCa() {
  bieuThuc = "";
  daTinhXong = false;
  capNhatManHinh("0");
}

function thucHienTinh() {
  if (!bieuThuc.trim()) return;
  try {
    const ketQua = dinhDangSo(tinhBieuThuc(bieuThuc));
    capNhatManHinh(ketQua);
    if (ketQua !== "Lỗi") {
      bieuThuc = ketQua;
      daTinhXong = true;
    }
  } catch {
    capNhatManHinh("Lỗi");
    daTinhXong = true;
  }
}

function xuLyNutBam(nut) {
  if (nut.hanhDong === "clear") {
    xoaTatCa();
  } else if (nut.hanhDong === "ngoac") {
    xuLyNgoac();
  } else if (nut.hanhDong === "tinh") {
    thucHienTinh();
  } else if (nut.giaTri === "%") {
    themPhanTram();
  } else if (TOAN_TU.includes(nut.giaTri)) {
    themToanTu(nut.giaTri);
  } else {
    themSoHoacCham(nut.giaTri);
  }
}

function renderBanPhim(danhSachNut) {
  if (!banPhimEl) return;

  const fragment = document.createDocumentFragment();
  for (const nut of danhSachNut) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `nut nut-${nut.loai}`;
    button.textContent = nut.nhan;
    button.addEventListener("click", () => xuLyNutBam(nut));
    fragment.appendChild(button);
  }

  banPhimEl.replaceChildren(fragment);
}

document.addEventListener("keydown", (event) => {
  const { key } = event;
  if ((key >= "0" && key <= "9") || key === ".") {
    themSoHoacCham(key);
  } else if (key === "+") {
    themToanTu("+");
  } else if (key === "-") {
    themToanTu("−");
  } else if (key === "*") {
    themToanTu("×");
  } else if (key === "/") {
    event.preventDefault();
    themToanTu("÷");
  } else if (key === "%") {
    themPhanTram();
  } else if (key === "(" || key === ")") {
    xuLyNgoac();
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    thucHienTinh();
  } else if (key === "Backspace") {
    bieuThuc = bieuThuc.trimEnd().slice(0, -1).trimEnd();
    daTinhXong = false;
    capNhatManHinh(bieuThuc ? undefined : "0");
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    xoaTatCa();
  }
});

renderBanPhim(nutBamList);
capNhatManHinh("0");
