
// Renderização da lista
function formatBRL(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

export function renderTransactions(transactions) {
  const transactionList = document.querySelector("#transaction-list");

  transactionList.innerHTML = "";

  transactions.forEach(transaction => {

    const li = document.createElement("li");

    const className = transaction.type === "income" ? "income" : "expense";
    li.classList.add(className);

    const description = document.createElement("span");
    description.textContent = transaction.description;
    description.classList.add("description");

    const amount = document.createElement("span");
    amount.textContent = formatBRL(transaction.amount);
    amount.classList.add("amount");

    const editButton = document.createElement("button");
    editButton.textContent = "Editar";
    editButton.setAttribute("data-id", transaction.id);
    editButton.classList.add("edit", "btn");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Remover";
    deleteButton.setAttribute("data-id", transaction.id);
    deleteButton.classList.add("delete", "btn");

    // group action buttons together for consistent layout
    const actions = document.createElement("div");
    actions.classList.add("actions");
    actions.append(editButton, deleteButton);

    li.append(description, amount, actions);

    transactionList.appendChild(li);

  });
}
export function updateDashboard(totals) {
  const balanceElement = document.querySelector("#balance");
  const incomeElement = document.querySelector("#income");
  const expenseElement = document.querySelector("#expense");

  balanceElement.textContent = formatBRL(totals.balance);
  incomeElement.textContent = formatBRL(totals.income);
  expenseElement.textContent = formatBRL(totals.expense);
  if (totals.balance < 0) {
  balanceElement.classList.add("negative");
  balanceElement.classList.remove("positive");
  } else {
  balanceElement.classList.add("positive");
  balanceElement.classList.remove("negative");
}
}
