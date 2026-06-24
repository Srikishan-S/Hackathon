const API_URL = "http://localhost:5000/api/patients";

export const fetchSystemState = async () => {
  const res = await fetch(`${API_URL}/queue`);
  return res.json();
};

export const createPatient = async (patient) => {
  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patient),
  });
  return res.json();
};

export const advanceQueueNext = async () => {
  const res = await fetch(`${API_URL}/advance`, { method: "POST" });
  return res.json();
};

export const purgeSystemDatabase = async () => {
  const res = await fetch(`${API_URL}/reset`, { method: "DELETE" });
  return res.json();
};
