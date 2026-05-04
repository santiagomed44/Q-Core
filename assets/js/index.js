const direccion = document.getElementById("direccion");
const addresses = document.getElementsByTagName("address");

for (let i = 0; i < addresses.length; i++) {
  if (addresses[i].id === "direccion") {
    addresses[i].style.color = "#F7A723";
  }
}