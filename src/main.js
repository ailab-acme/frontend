const api = import.meta.env.VITE_API_URL || "http://localhost:3000";

const hello = await fetch(`${api}/api/hello`).then((r) => r.json()).catch(() => null);
document.getElementById("hello").textContent = hello ? hello.message : "Backend not reachable";

const health = await fetch(`${api}/api/health`).then((r) => r.json()).catch(() => null);
document.getElementById("health").textContent = `Backend health: ${health?.ok ? "ok" : "unavailable"}`;

const orders = await fetch(`${api}/api/orders`).then((r) => r.json()).catch(() => []);
document.getElementById("orders").innerHTML = orders.map((o) => `<li>#${o.id} ${o.item}</li>`).join("");
