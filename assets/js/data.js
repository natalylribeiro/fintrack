// Array para armazenar as transações
let transactions = [];

// Funções de manipulação
export function addTransaction(transaction) {
  transactions.unshift(transaction);
}

export function getTransactions() {
  return transactions;
}

export function updateTransaction(id, updatedTransaction) {
  transactions = transactions.map(t => {
    if (t.id === id) {
      return { ...t, ...updatedTransaction };
    }
    return t;
  });
}

export function getTotals() {
  const incomeTotal = transactions
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expenseTotal = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balanceTotal = incomeTotal - expenseTotal;

  return {
    income: incomeTotal,
    expense: expenseTotal,
    balance: balanceTotal
  };
}
export function setTransactions(newTransactions) {
  transactions = newTransactions;
}

export function removeTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
}