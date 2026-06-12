const products = require('../data/products');

exports.getAllProducts = (req,res)=>{

   res.status(200).json(products);

};

exports.getProductById = (req,res)=>{

   const id = parseInt(req.params.id);

   const product =
   products.find(
       p => p.id === id
   );

   if(!product){

       return res.status(404).json({
           message:"Product Not Found"
       });
   }

   res.status(200).json(product);

};

exports.addProduct = (req,res)=>{

   const newProduct = {

       id: products.length + 1,

       name: req.body.name,

       price: req.body.price
   };

   products.push(newProduct);

   res.status(201).json(newProduct);

};
