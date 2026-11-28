const BASE_URL = "http://localhost:8080/api/accounts";

export async function fetchAccounts() {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error("Failed to fetch accounts.");
  return response.json();
}

export async function fetchTransactions() {
  const response = await fetch(`${BASE_URL}/transactions`);
  if (!response.ok) throw new Error("Failed to fetch transaction ledger.");
  return response.json();
}

export async function executeTransfer(transferPayload) {
  const response = await fetch(`${BASE_URL}/transfer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(transferPayload),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Transfer failed.");
  return data;
}