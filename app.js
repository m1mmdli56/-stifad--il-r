// Data
const insanlar = [
  { id: 0, ad: "Əli", yaş: 25, işYeri: "Azercell" },
  { id: 1, ad: "Zəhra", yaş: 30, işYeri: "Kapital Bank" },
  { id: 2, ad: "Rəhim", yaş: 22, işYeri: "Bakcell" },
  { id: 3, ad: "Leyla", yaş: 28, işYeri: "ABB" },
  { id: 4, ad: "İsmayıl", yaş: 35, işYeri: "Pasha Holding" },
  { id: 5, ad: "Məryəm", yaş: 26, işYeri: "ADA Universiteti" },
  { id: 6, ad: "Fərid", yaş: 32, işYeri: "Azersun" },
  { id: 7, ad: "Şəms", yaş: 27, işYeri: "Ministry of Education" },
  { id: 8, ad: "Cavid", yaş: 24, işYeri: "AzInTelecom" },
  { id: 9, ad: "Aysel", yaş: 29, işYeri: "ASAN Xidmət" },
  { id: 10, ad: "Tural", yaş: 31, işYeri: "SOCAR" },
  { id: 11, ad: "Gülşən", yaş: 33, işYeri: "Naxçıvan Bank" },
  { id: 12, ad: "Rauf", yaş: 23, işYeri: "Expressbank" },
  { id: 13, ad: "Kamil", yaş: 27, işYeri: "Azal" },
  { id: 14, ad: "Səbinə", yaş: 34, işYeri: "Nar Mobile" },
];

// HTML elements
const searchInp = document.getElementById("searchInp");
const addUserForm = document.getElementById("addUserForm");
const tableBody = document.getElementById("tableBody");

// === FUNCTIONS ===

// Show users
const showUsers = (arr) => {
  tableBody.innerHTML = "";

  if (arr.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="5" class="no-data">Data yoxdur</td></tr>`;
    return;
  }

  arr.forEach((user) => {
    const row = `
      <tr>
        <td>${user.id}</td>
        <td>${user.ad}</td>
        <td>${user.yaş}</td>
        <td>${user.işYeri}</td>
        <td class="actions">
          <button class="edit-btn" onclick="editUser(${user.id})">Edit</button>
          <button class="delete-btn" onclick="deleteUser(${user.id})">Delete</button>
        </td>
      </tr>`;
    tableBody.innerHTML += row;
  });
};

// Toast message
const toast = (mesaj, type = "info") => {
  const colors = {
    success: "green",
    error: "red",
    warning: "yellow",
    info: "#555",
  };

  const color = type === "warning" ? "black" : "white";

  Toastify({
    text: mesaj,
    duration: 3000,
    close: true,
    gravity: "top",
    position: "right",
    style: {
      background: colors[type] || "#555",
      color,
      fontSize: "13px",
      borderRadius: "6px",
    },
  }).showToast();
};

// Delete user
const deleteUser = (id) => {
  if (!confirm("Əminsən?")) return;

  const index = insanlar.findIndex((user) => user.id === id);
  if (index === -1) return toast("İstifadəçi tapılmadı", "error");

  insanlar.splice(index, 1);
  showUsers(insanlar);
  toast("İstifadəçi uğurla silindi", "success");
};

// Edit user
const editUser = (id) => {
  const index = insanlar.findIndex((u) => u.id === id);
  if (index === -1) return toast("İstifadəçi tapılmadı", "error");

  const user = insanlar[index];
  const newName = prompt("Yeni adı daxil edin:", user.ad);
  const newAge = prompt("Yeni yaşı daxil edin:", user.yaş);
  const newWork = prompt("Yeni iş yerini daxil edin:", user.işYeri);

  if (!newName || !newAge || !newWork)
    return toast("Düzgün məlumat daxil edin", "warning");

  insanlar[index] = {
    ...user,
    ad: newName.trim(),
    yaş: Number(newAge),
    işYeri: newWork.trim(),
  };

  showUsers(insanlar);
  toast("İstifadəçi uğurla yeniləndi", "success");
};

// Add new user
const handleSubmit = (e) => {
  e.preventDefault();

  const nameInp = document.getElementsByName("nameInp")[0];
  const ageInp = document.getElementsByName("ageInp")[0];
  const workInp = document.getElementsByName("workInp")[0];

  if (!nameInp.value.trim() || !ageInp.value.trim() || !workInp.value.trim()) {
    return toast("Bütün xanaları doldurun", "error");
  }

  const newUser = {
    id: Date.now(),
    ad:
      nameInp.value.trim()[0].toUpperCase() +
      nameInp.value.trim().slice(1).toLowerCase(),
    yaş: Number(ageInp.value),
    işYeri: workInp.value.trim(),
  };

  insanlar.unshift(newUser);
  addUserForm.reset();
  showUsers(insanlar);
  toast("Yeni istifadəçi əlavə olundu", "success");
};

// Search user
const handleSearch = (e) => {
  const word = e.target.value.toLowerCase();
  const filtered = insanlar.filter(
    (u) =>
      u.ad.toLowerCase().includes(word) ||
      u.yaş.toString().includes(word) ||
      u.işYeri.toLowerCase().includes(word)
  );
  showUsers(filtered);
};

// === INIT ===
showUsers(insanlar);
searchInp.addEventListener("input", handleSearch);
addUserForm.addEventListener("submit", handleSubmit);
