import assert from "node:assert/strict";
import test from "node:test";
import app from "../src/app.js";

let server;
let baseUrl;

test.before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}/api`;
});

test.after(() => server.close());

test("Lab 5 API returns the expected REST status codes", async () => {
  let response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);

  response = await fetch(`${baseUrl}/products?keyword=áo&category=Nữ`);
  assert.equal(response.status, 200);
  assert.ok((await response.json()).length > 0);

  response = await fetch(`${baseUrl}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Mấn đội đầu thêu tay", price: 320000, category: "Phụ kiện", stock: 10 })
  });
  assert.equal(response.status, 201);
  const created = await response.json();

  response = await fetch(`${baseUrl}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "", price: -5 })
  });
  assert.equal(response.status, 400);

  response = await fetch(`${baseUrl}/products/${created.id}/stock`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ stock: 6 })
  });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).stock, 6);

  response = await fetch(`${baseUrl}/products/${created.id}`, { method: "DELETE" });
  assert.equal(response.status, 204);

  response = await fetch(`${baseUrl}/products/${created.id}`);
  assert.equal(response.status, 404);

  response = await fetch(`${baseUrl}/products/categories`);
  assert.equal(response.status, 200);
  assert.ok((await response.json()).includes("Nữ"));

  response = await fetch(`${baseUrl}/xyz`);
  assert.equal(response.status, 404);
});
