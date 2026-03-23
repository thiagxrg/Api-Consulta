const fs = require("fs");

const products = JSON.parse(fs.readFileSync("./products.json"));
const users = JSON.parse(fs.readFileSync("./users.json"));
const posts = JSON.parse(fs.readFileSync("./posts.json"));

const db = {
  products: products.products || products,
  users: users.users || users,
  posts: posts.posts || posts
};

fs.writeFileSync("db.json", JSON.stringify(db, null, 2));

console.log("db.json creado correctamente");