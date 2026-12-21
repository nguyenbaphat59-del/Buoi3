let id = 0;
let total = 0;

function add() {
  const pname = document.getElementById("pname").value;
  const qty = Number(document.getElementById("qty").value);
  const price = Number(document.getElementById("pri").value);
  const sub = qty * price;

  id++;
  total += sub;

  document.getElementById("tbody").innerHTML +=
    `<tr><td>${id}</td><td>${pname}</td><td>${qty}</td><td>${price}</td><td>${sub}</td></tr>`;
  document.getElementById("total").textContent = total;
}
