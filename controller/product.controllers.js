const path = require("path");
const allProduct = (req, res) => {
  res.sendFile(path.join(__dirname, "..", "view", "product.view.html"));
};

module.exports = { allProduct };
