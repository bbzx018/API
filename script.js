// --- 1. สินค้าคงคลัง ---
const products = [
  { name: "CPU", price: 300, stock: 50 },
  { name: "GPU", price: 500, stock: 0 },
  { name: "RAM", price: 100, stock: 100 },
  { name: "SSD", price: 150, stock: 5 },
  { name: "PSU", price: 120, stock: 0 }
];

const container = document.getElementById("product-container");
products.forEach(p => {
  const pEl = document.createElement("p");
  if (p.stock === 0) {
    pEl.textContent = `${p.name} - ราคา ${p.price} บาท: สินค้าหมด`;
    pEl.classList.add("out-of-stock");
  } else {
    pEl.textContent = `${p.name} - ราคา ${p.price} บาท (คงเหลือ ${p.stock})`;
  }
  container.appendChild(pEl);
});

// --- 2. แกลเลอรีภาพ ---
const thumbnails = [
  "https://via.placeholder.com/400x300?text=รูป+1",
  "https://via.placeholder.com/400x300?text=รูป+2",
  "https://via.placeholder.com/400x300?text=รูป+3",
  "https://via.placeholder.com/400x300?text=รูป+4"
];

const mainImage = document.getElementById("main-image");
const gallery = document.getElementById("gallery");

// ตั้งค่าเริ่มต้น
mainImage.src = thumbnails[0];

thumbnails.forEach((url, idx) => {
  const img = document.createElement("img");
  img.src = url;
  img.alt = `thumbnail ${idx + 1}`;
  if (idx === 0) img.classList.add("selected");
  img.addEventListener("click", () => {
    // เปลี่ยนภาพหลัก
    mainImage.src = url;
    // ไฮไลต์ที่เลือก
    gallery.querySelectorAll("img").forEach(i => i.classList.remove("selected"));
    img.classList.add("selected");
  });
  gallery.appendChild(img);
});

// --- 3. แสดงผลตามสถานะผู้ใช้ ---
let isLoggedIn = false; // สลับเป็น true/false เพื่อทดลอง

const userProfile = document.getElementById("user-profile");
const guestMessage = document.getElementById("guest-message");
const loginBtn = document.getElementById("login-btn");

function updateView() {
  if (isLoggedIn) {
    userProfile.style.display = "";
    guestMessage.style.display = "none";
  } else {
    userProfile.style.display = "none";
    guestMessage.style.display = "";
  }
}
updateView();

// ตัวอย่างเปลี่ยนสถานะ (ปุ่ม)
loginBtn.addEventListener("click", () => {
  isLoggedIn = true;
  updateView();
});
