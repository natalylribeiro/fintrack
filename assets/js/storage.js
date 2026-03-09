const STORAGE_KEY = "fintrack:transactions";

export function saveTransactions(transactions) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

export function loadTransactions() {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) return [];
  console.log("Loaded transactions:", JSON.parse(data));
  return JSON.parse(data);
}