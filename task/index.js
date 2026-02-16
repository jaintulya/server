const express = require('express');
const app = express();

const users = [
{
"id": 1,
"title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
"price": 109.95,
"category": "men's clothing",
"image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
"rating": {
"rate": 3.9,
"count": 120
}
},
{
"id": 2,
"title": "Mens Casual Premium Slim Fit T-Shirts ",
"price": 22.3,
"category": "men's clothing",
"image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
"rating": {
"rate": 4.1,
"count": 259
}
},
{
"id": 3,
"title": "Cotton Jacket",
"price": 55.99,
"category": "women’s clothing",
"image": "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",
"rating": {
"rate": 4.7,
"count": 500
}
}]

app.get('/all',(req,res)=>
{
    res.status(200).json(users);
});

app.get("/product/:id",(req,res)=>{
    const userId = Number(req.params.id);
  const user = users.find(u => u.id === userId);
   console.log(userId);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
 
  res.status(200).json(user);
});

app.get("/product/v1/:category",(req,res)=>{
    const userCat = req.params.category;
  const user = users.find(u => u.category === userCat);
   console.log(userCat);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
 
  res.status(200).json(user);
});


app.use(express.json());

app.post("/users", (req, res) => {
  const newUser = {
    id: users.length + 1,
    title: req.body.title,
    price: req.body.price
  };

  users.push(newUser);

  res.status(201).json({
    message: "User created",
    user: newUser
  });
});

app.get("/product/:id/:one/:two",(req,res)=>{
    const userId = Number(req.params.id);
  const user = users.find(u => u.id === userId);
   console.log(userId);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
 
  res.status(200).json(user);
});


app.listen(3000,()=>{
    console.log("server is started on port 3000");
})