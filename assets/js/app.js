import {
  addTransaction,
  getTransactions,
  getTotals,
  setTransactions,
  removeTransaction,
  updateTransaction
} from "./data.js";

import { renderTransactions, updateDashboard } from "./ui.js";
import { loadTransactions, saveTransactions } from "./storage.js";

// utility to normalize transaction descriptions
function normalizeDescription(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/^./, letter => letter.toUpperCase());
}

// DOM - seletores
const form = document.querySelector("#transaction-form");
const descriptionInput = document.querySelector("#description");
const amountInput = document.querySelector("#amount");
const typeSelect = document.querySelector("#type");
const transactionList = document.querySelector("#transaction-list");
const submitButton = form.querySelector("button");

let editingTransactionId = null;

// Inicialização
const initialTransactions = loadTransactions();
setTransactions(initialTransactions);

renderTransactions(getTransactions());
updateDashboard(getTotals());

// Submit: adicionar ou editar transação
form.addEventListener("submit", function (event) {
  event.preventDefault();

  let description = descriptionInput.value;
  const amount = parseFloat(amountInput.value);
  const type = typeSelect.value;

  // validate amount range
  if (amount <= 0 || amount > 1000000 || Number.isNaN(amount)) {
    alert("Valor inválido");
    return;
  }

  // normalize description text
  description = normalizeDescription(description);

  if (!description) return;

  if (editingTransactionId) {
    updateTransaction(editingTransactionId, {
      description,
      amount,
      type
    });

    editingTransactionId = null;
    submitButton.textContent = "Adicionar";
  } else {
    const newTransaction = {
      id: crypto.randomUUID(),
      description,
      amount,
      type
    };

    addTransaction(newTransaction);
  }

  saveTransactions(getTransactions());
  renderTransactions(getTransactions());
  updateDashboard(getTotals());

  descriptionInput.value = "";
  amountInput.value = "";
  typeSelect.value = "income";
});

// Click: editar ou remover transação
transactionList.addEventListener("click", function (event) {
  const btn = event.target.closest("button");
  if (!btn) return;

  const id = btn.getAttribute("data-id");
  if (!id) return;

  if (btn.classList.contains("edit")) {
    const transaction = getTransactions().find(t => t.id === id);

    if (!transaction) return;

    descriptionInput.value = transaction.description;
    amountInput.value = transaction.amount;
    typeSelect.value = transaction.type;

    editingTransactionId = id;
    submitButton.textContent = "Salvar edição";
    descriptionInput.focus();
    return;
  }

 if (btn.classList.contains("delete")) {

  const transaction = getTransactions().find(t => t.id === id);

  const confirmDelete = confirm(`Remover "${transaction.description}"?`);

  if (!confirmDelete) return;

  removeTransaction(id);

  saveTransactions(getTransactions());
  renderTransactions(getTransactions());
  updateDashboard(getTotals());



    // Se estiver editando a transação removida, resetar o modo
    if (editingTransactionId === id) {
      editingTransactionId = null;
      submitButton.textContent = "Adicionar";
      descriptionInput.value = "";
      amountInput.value = "";
      typeSelect.value = "income";
    }
  }
});