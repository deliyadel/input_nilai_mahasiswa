// logic.js
import { db } from "./firebase-config.js";
import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

console.log("✅ logic.js berhasil dimuat");

// Referensi ke koleksi Firestore
const colRef = collection(db, "mahasiswa");
let editId = null;

// 🔹 SIMPAN DATA
async function simpanData() {
  console.log("➡ Tombol Simpan diklik");

  const nim = document.getElementById("nim").value.trim();
  const nama = document.getElementById("nama").value.trim();
  const matkul = document.getElementById("matkul").value.trim();
  const nilai = document.getElementById("nilai").value.trim();

  if (!nim || !nama || !matkul || !nilai) {
    alert("⚠ Semua field harus diisi!");
    return;
  }

  try {
    await addDoc(colRef, { nim, nama, matkul, nilai });
    document.getElementById("formNilai").reset();
    alert("✅ Data berhasil disimpan!");
  } catch (error) {
    console.error("❌ Gagal menyimpan data:", error);
    alert("Terjadi kesalahan saat menyimpan data. Cek console!");
  }
}

// 🔹 TAMPILKAN DATA REALTIME
function tampilkanDataRealtime() {
  const tabelBody = document.getElementById("dataTabel");
  onSnapshot(colRef, (snapshot) => {
    tabelBody.innerHTML = "";
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const row = `
        <tr>
          <td>${data.nim}</td>
          <td>${data.nama}</td>
          <td>${data.matkul}</td>
          <td>${data.nilai}</td>
          <td>
            <button class="edit-btn" data-id="${docSnap.id}">✏ Edit</button>
            <button class="delete-btn" data-id="${docSnap.id}">🗑 Hapus</button>
          </td>
        </tr>`;
      tabelBody.innerHTML += row;
    });

    // Tambahkan event listener setelah tabel diperbarui
    aktifkanTombolAksi();
  });
}

// 🔹 AKTIFKAN TOMBOL EDIT & HAPUS
function aktifkanTombolAksi() {
  // 🔸 Edit Data
  document.querySelectorAll(".edit-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const row = e.target.closest("tr").children;
      editId = btn.dataset.id;

      document.getElementById("nim").value = row[0].textContent;
      document.getElementById("nama").value = row[1].textContent;
      document.getElementById("matkul").value = row[2].textContent;
      document.getElementById("nilai").value = row[3].textContent;

      document.getElementById("btnSimpan").style.display = "none";
      document.getElementById("btnUpdate").style.display = "inline-block";
    });
  });

  // 🔸 Hapus Data
  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const id = e.target.getAttribute("data-id");
      if (confirm("Yakin ingin menghapus data ini?")) {
        try {
          await deleteDoc(doc(db, "mahasiswa", id));
          alert("🗑️ Data berhasil dihapus!");
        } catch (error) {
          console.error("Gagal menghapus data:", error);
          alert("❌ Terjadi kesalahan saat menghapus data.");
        }
      }
    });
  });
}

// 🔹 UPDATE DATA
async function updateData() {
  if (!editId) {
    alert("⚠ Tidak ada data yang dipilih untuk diupdate!");
    return;
  }

  const docRef = doc(db, "mahasiswa", editId);
  const updatedData = {
    nim: document.getElementById("nim").value.trim(),
    nama: document.getElementById("nama").value.trim(),
    matkul: document.getElementById("matkul").value.trim(),
    nilai: document.getElementById("nilai").value.trim(),
  };

  try {
    await updateDoc(docRef, updatedData);
    alert("✅ Data berhasil diperbarui!");
    document.getElementById("formNilai").reset();
    document.getElementById("btnSimpan").style.display = "inline-block";
    document.getElementById("btnUpdate").style.display = "none";
    editId = null;
  } catch (error) {
    console.error("❌ Gagal mengupdate data:", error);
    alert("Terjadi kesalahan saat memperbarui data!");
  }
}

// 🔹 JALANKAN KETIKA HALAMAN SELESAI DIMUAT
document.addEventListener("DOMContentLoaded", () => {
  const btnSimpan = document.getElementById("btnSimpan");
  const btnUpdate = document.getElementById("btnUpdate");

  btnSimpan.addEventListener("click", simpanData);
  btnUpdate.addEventListener("click", updateData);

  tampilkanDataRealtime();
});
