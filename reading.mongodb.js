use("ecommerce");
db.products.find({name: "Mechanical Keyboard"})
//db.products.find({category:"Electronics"})
//db.products.find({price : {$gt:100}})
//db.products.find({$and:[{category:"Computers"},{price:{$gt:1000}}]},{name:1,price:1,_id:0})
db.products.find().sort({price:-1}).skip(1).limit(1)
