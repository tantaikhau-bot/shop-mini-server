import assert from "node:assert/strict";
import test from "node:test";
import app from "../src/app.js";
import pool from "../src/config/db.js";

let server;
let baseUrl;
let createdOrderId;

test.before(async () => {
  await pool.query("SELECT 1");
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}/api`;
});

test.after(async () => {
  if (createdOrderId) await pool.query("DELETE FROM orders WHERE id = ?", [createdOrderId]);
  await new Promise((resolve) => server.close(resolve));
  await pool.end();
});

test("Lab 8 API đọc MySQL, phân trang và trả lỗi Zod", async () => {
  let response = await fetch(`${baseUrl}/categories`);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).length, 4);

  response = await fetch(`${baseUrl}/products?page=1&limit=4&sort=price_asc`);
  assert.equal(response.status, 200);
  const page = await response.json();
  assert.equal(page.items.length, 4);
  assert.ok(page.total >= 4);
  assert.equal(page.totalPages, Math.ceil(page.total/4));
  assert.ok(page.items[0].price <= page.items[1].price);

  response = await fetch(`${baseUrl}/products?sort=wrong&page=0`);
  assert.equal(response.status, 400);
  const invalidQuery = await response.json();
  assert.equal(invalidQuery.message, "Dữ liệu không hợp lệ");
  assert.ok(invalidQuery.errors.length >= 2);

});

test("Lab 8: tài khoản, phân quyền, tồn kho và giới hạn đăng nhập", async t=>{
 async function request(method,path,status,token,body){
  const response=await fetch(baseUrl+path,{method,headers:{"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{})},body:JSON.stringify(body)});
  assert.equal(response.status,status,method+" "+path);
  return status===204?null:response.json();
 }
 const users=[];
 let product;
 t.after(async()=>{
   if(createdOrderId){await pool.query("DELETE FROM orders WHERE id=?",[createdOrderId]);createdOrderId=null}
   if(product)await pool.query("DELETE FROM products WHERE id=?",[product.id]);
   for(const id of users)await pool.query("DELETE FROM users WHERE id=?",[id]);
 });
 const input={email:crypto.randomUUID()+"@example.test",fullName:"Lab Test",password:"TestOnly123",role:"admin"};
 const register=body=>request("POST","/auth/register",201,null,body);
 await request("POST","/auth/register",400,null,{...input,password:"12345678"});
 const a=await register(input);users.push(a.user.id);
 assert.equal(a.user.role,"customer");
 assert.ok(!a.user.passwordHash);
 await request("POST","/auth/register",409,null,input);
 const b=await register({...input,email:"b"+input.email});users.push(b.user.id);
 const c=await register({...input,email:"c"+input.email});users.push(c.user.id);
 await pool.query("UPDATE users SET role='admin' WHERE id=?",[c.user.id]);
 const admin=c.token;
 const data={name:"Test Lab 8",price:120000,stock:2,categoryId:1};
 await request("POST","/products",401,null,data);
 await request("POST","/products",403,a.token,data);
 await request("GET","/orders",403,a.token);
 await request("POST","/products",400,admin,{price:-1});
 product=await request("POST","/products",201,admin,data);
 await request("PUT","/products/"+product.id,200,admin,{...data,name:"Lab 8 updated"});
 const order={customerName:"Test Lab",phone:"0901234567",address:"Thủ Dầu Một",userId:b.user.id,items:[{productId:product.id,quantity:2}]};
 await request("POST","/orders",401,null,order);
 const result=await request("POST","/orders",201,a.token,order);
 createdOrderId=result.id;
 assert.equal(result.userId,a.user.id);
 assert.equal(result.total,240000);
 const path="/orders/"+result.id;
 await request("GET",path,404,b.token);
 await request("GET",path,200,a.token);
 await request("DELETE","/products/"+product.id,409,admin);
 await request("POST","/orders",409,a.token,order);
 await request("PATCH",path+"/status",403,a.token,{status:"cancelled"});
 await request("PATCH",path+"/status",200,admin,{status:"cancelled"});
 await request("PATCH",path+"/status",409,admin,{status:"confirmed"});
 assert.equal((await request("GET","/products/"+product.id,200)).stock,2);
 await pool.query("DELETE FROM orders WHERE id=?",[createdOrderId]); createdOrderId=null;
 await request("DELETE","/products/"+product.id,204,admin);product=null;
 const login=body=>request("POST","/auth/login",401,null,body);
 const wrong=await login({...input,password:"wrong"});
 assert.deepEqual(wrong,await login({...input,email:"missing"+input.email}));
 for(let i=0;i<8;i++)await login({...input,email:"missing"+input.email});
 await request("POST","/auth/login",429,null,input);
});
