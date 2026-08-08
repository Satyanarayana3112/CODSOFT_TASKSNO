let data = JSON.parse(localStorage.getItem("expenses")) || [];
let editId = null;

const $ = id => document.getElementById(id);

$("date").value = new Date().toISOString().split("T")[0];

function save() {
  localStorage.setItem("expenses", JSON.stringify(data));
}

function render() {
  let type = $("filterType").value;
  let cat = $("filterCategory").value;

  let list = data.filter(x =>
    (type == "all" || x.type == type) &&
    (cat == "all" || x.category == cat)
  );

  $("list").innerHTML = list.length ? list.map(x => `
    <div class="transaction ${x.type}">
      <div class="icon">${x.type == "income" ? "↑" : "↓"}</div>

      <div class="details">
        <h3>${x.description}</h3>
        <p>${x.date}</p>
        <span class="category">${x.category}</span>
      </div>

      <div class="amount">
        ${x.type == "income" ? "+" : "-"}₹${x.amount.toFixed(2)}
      </div>

      <div class="actions">
        <button class="edit" onclick="edit(${x.id})">✏️</button>
        <button class="delete" onclick="remove(${x.id})">🗑️</button>
      </div>
    </div>
  `).join("") : `<div class="empty">💰 No transactions found</div>`;

  let income = data
    .filter(x => x.type == "income")
    .reduce((s,x) => s + x.amount, 0);

  let expense = data
    .filter(x => x.type == "expense")
    .reduce((s,x) => s + x.amount, 0);

  $("income").textContent = "₹" + income.toFixed(2);
  $("expense").textContent = "₹" + expense.toFixed(2);
  $("balance").textContent = "₹" + (income - expense).toFixed(2);
}

$("form").onsubmit = e => {
  e.preventDefault();

  let item = {
    id: editId || Date.now(),
    type: $("type").value,
    amount: Number($("amount").value),
    category: $("category").value,
    date: $("date").value,
    description: $("description").value.trim()
  };

  if (!item.amount || !item.description) return;

  if (editId) {
    let i = data.findIndex(x => x.id == editId);
    data[i] = item;
    editId = null;
    $("submit").textContent = "Add Transaction";
    $("cancel").classList.add("hide");
  } else {
    data.unshift(item);
  }

  save();
  e.target.reset();
  $("date").value = new Date().toISOString().split("T")[0];
  render();
};

function edit(id) {
  let x = data.find(x => x.id == id);

  $("type").value = x.type;
  $("amount").value = x.amount;
  $("category").value = x.category;
  $("date").value = x.date;
  $("description").value = x.description;

  editId = id;
  $("submit").textContent = "Update";
  $("cancel").classList.remove("hide");
}

$("cancel").onclick = () => {
  editId = null;
  $("form").reset();
  $("date").value = new Date().toISOString().split("T")[0];
  $("submit").textContent = "Add Transaction";
  $("cancel").classList.add("hide");
};

function remove(id) {
  if (confirm("Delete this transaction?")) {
    data = data.filter(x => x.id != id);
    save();
    render();
  }
}

$("clear").onclick = () => {
  if (data.length && confirm("Clear all transactions?")) {
    data = [];
    save();
    render();
  }
};

$("filterType").onchange = render;
$("filterCategory").onchange = render;

render();