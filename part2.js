const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const filePath = path.resolve("users.json");
let port = 3000;

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // --------------------------------------------
  // 1) POST /user  --> Create New User
  // --------------------------------------------
  if (method === "POST" && url === "/user") {
    let body = "";

    req.on("data", (chunk) => (body += chunk));

    req.on("end", () => {
      const newUser = JSON.parse(body);

      let users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

      let exists = users.some((u) => u.email === newUser.email);
      if (exists) {
        res.writeHead(400);
        return res.end("Email already exists");
      }

      users.push(newUser);

      fs.writeFileSync(filePath, JSON.stringify(users, null, 2), "utf-8");

      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "User Added", user: newUser }));
    });

    return;
  }

  // --------------------------------------------
  // 2) PATCH /user/:id  --> Update User By ID
  // --------------------------------------------
  if (method === "PATCH" && url.startsWith("/user/")) {
    const userId = url.split("/")[2];
    let body = "";

    req.on("data", (chunk) => (body += chunk));

    req.on("end", () => {
      const updates = JSON.parse(body);

      let users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

      let user = users.find((u) => u.id == userId);
      if (!user) {
        res.writeHead(404);
        return res.end("User not found");
      }

      Object.assign(user, updates);

      fs.writeFileSync(filePath, JSON.stringify(users, null, 2), "utf-8");

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "User updated", user }));
    });

    return;
  }

  // --------------------------------------------
  // 3) DELETE /user/:id  --> Delete User By ID
  // --------------------------------------------
  if (method === "DELETE" && url.startsWith("/user/")) {
    const userId = url.split("/")[2];

    let users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    let exists = users.some((u) => u.id == userId);
    if (!exists) {
      res.writeHead(404);
      return res.end("User not found");
    }

    users = users.filter((u) => u.id != userId);

    fs.writeFileSync(filePath, JSON.stringify(users, null, 2), "utf-8");

    res.writeHead(200);
    res.end("User deleted");
    return;
  }

  // --------------------------------------------
  // 4) GET /user  --> Get All Users
  // --------------------------------------------
  if (method === "GET" && url === "/user") {
    const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(users));
  }

  // --------------------------------------------
  // 5) GET /user/:id  --> Get User By ID
  // --------------------------------------------
  if (method === "GET" && url.startsWith("/user/")) {
    const userId = url.split("/")[2];

    const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    const user = users.find((u) => u.id == userId);
    if (!user) {
      res.writeHead(404);
      return res.end("User not found");
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(user));
  }

  res.writeHead(404);
  res.end("Route not found");
});

// Start server
server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
