// User masukkan nama
document.addEventListener("DOMContentLoaded", function(){

  let namaUser = prompt("Masukkan nama Anda:");

  // jika user klik cancel / kosong
  if(!namaUser || namaUser.trim() === ""){
    namaUser = "Guest";
  }

  document.querySelector(".user").innerText =
    "Hi " + namaUser + ", Welcome To Website";

});


// Form 
document.getElementById("form").addEventListener("submit", function(e){
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const tgl = document.getElementById("tgl").value;
  const pesan = document.getElementById("pesan").value;
  const jk = document.querySelector('input[name="jk"]:checked').value;

  const waktu = new Date().toString();

  document.getElementById("hasil").innerHTML = `
    <b>Current time:</b> ${waktu} <br><br>
    Nama: ${nama} <br>
    Tanggal Lahir: ${tgl} <br>
    Jenis Kelamin: ${jk} <br>
    Pesan: ${pesan}
  `;
});
