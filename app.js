const express = require("express");
const app = express();
const productRoute = require("./routes/product.routes");
app.use("/products", productRoute);
app.listen(3000, () => {
  console.log("server is running on 3000");
});
