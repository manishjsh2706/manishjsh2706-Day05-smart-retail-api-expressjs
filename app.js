const express = require('express');

const app = express();

const logger =
require('./middleware/logger');

app.use(logger);

app.use(express.json());

const productRoutes =
require('./routes/ProductRoutes');

app.use('/products',productRoutes);

app.listen(3000,()=>{

   console.log("Server Running");

});
