const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Set EJS as the view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware to serve static files (CSS, images, JS)
app.use(express.static(path.join(__dirname, "public")));

// Categories with products
const categories = [
  { 
    name: "Electronics", 
    products: [
      { name: "Smartphone", image: "https://www.jiomart.com/images/product/original/493839355/apple-iphone-15-pro-max-256-gb-black-titanium-digital-o493839355-p604576516-0-202309141710.jpeg?im=Resize=(420,420)", price: 15000, discount: 10 },
      { name: "Headphones", image: "https://cdn.shopify.com/s/files/1/0548/8849/7221/files/Flex_4a400d3e-607f-4b03-8109-833f118a1c18.jpg?v=1753965659", price: 2000, discount: 20 },
      { name: "Laptop", image: "https://www.cnet.com/a/img/resize/bb8a2aa9c31f8ec08d82228a51eabf05f00e54d2/hub/2025/03/10/d190e21d-9634-440d-8f33-396c8cb3da6a/m4-macbook-air-15-11.jpg?auto=webp&height=500", price: 55000, discount: 15 },
      { name: "Smartwatch", image: "https://rukminim2.flixcart.com/image/260/260/xif0q/smartwatch/l/7/8/-original-imahauh2xtkdjmma.jpeg?q=90&crop=false", price: 4000, discount: 18 },
      { name: "Camera", image: "https://www.picturecorrect.com/wp-content/uploads/2016/05/dslr-camera-features.jpg", price: 30000, discount: 12 }
    ]
  },
  { 
    name: "Fashion", 
    products: [
      { name: "T-shirt", image: "https://thehouseofrare.com/cdn/shop/files/gis-mens-solid-t-shirt-black27624_91fbdead-2d6e-4b23-a5b6-596ddf9ce756.jpg?v=1747223789", price: 500, discount: 25 },
      { name: "Jeans", image: "https://m.media-amazon.com/images/I/91E69wClQ4L._UY1100_.jpg", price: 1200, discount: 30 },
      { name: "Sneakers", image: "https://m.media-amazon.com/images/I/41iWFl52nuL._SR290,290_.jpg", price: 2500, discount: 20 },
      { name: "Jacket", image: "https://static.wixstatic.com/media/464bd7_576d9ec265c2424c99d61fa8040c3a31~mv2.jpg/v1/fill/w_980,h_980,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/464bd7_576d9ec265c2424c99d61fa8040c3a31~mv2.jpg", price: 3500, discount: 15 },
      { name: "Handbag", image: "https://www.remelifestyle.in/wp-content/uploads/2019/07/designer-handbag.jpg", price: 2000, discount: 22 }
    ]
  },
  { 
    name: "Home Appliances", 
    products: [
      { name: "Refrigerator", image: "https://media.istockphoto.com/id/1399160717/photo/refrigerator-standing-in-empty-room-free-copy-space-for-text-or-other-objects-household.jpg?s=612x612&w=0&k=20&c=U9H5GlhjPKbCuNRaOpO1T2H3vbnexjonA2RR-FSf_84=", price: 40000, discount: 18 },
      { name: "Washing Machine", image: "https://cdn.thewirecutter.com/wp-content/media/2024/01/washerdryers-2048px-GTW585BSVWS1.jpg?auto=webp&quality=75&crop=1.91:1&width=1200", price: 25000, discount: 20 },
      { name: "Microwave Oven", image: "https://img.freepik.com/premium-photo/microwave-oven-kitchen-uhd-8k-generative-ai_849906-8713.jpg", price: 12000, discount: 15 },
      { name: "Air Conditioner", image: "https://img.freepik.com/premium-photo/air-conditioner-design-hd-8k-wallpaper-stock-photographic-image_890746-39745.jpg", price: 35000, discount: 10 },
      { name: "Vacuum Cleaner", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhfePUae9tA1QzFto0b9JEmJCHkyIuJbU08A&s", price: 8000, discount: 25 }
    ]
  }
];

// Route for product list page
app.get("/", (req, res) => {
  res.render("productlist", { categories });
});


app.get("/headphones", (req, res) => {
  res.render("productdetails/headphones"); 
});

app.get("/smartphone", (req, res) => {
  res.render("productdetails/smartphone"); 
});

app.get("/laptop", (req, res) => {
  res.render("productdetails/laptop"); 
});

app.get("/tshirt", (req, res) => {
  res.render("productdetails/tshirt"); 
});

app.get("/jeans", (req, res) => {
  res.render("productdetails/jeans"); 
});

app.get("/sneakers", (req, res) => {
  res.render("productdetails/sneakers"); 
});

app.get("/refrigerator", (req, res) => {
  res.render("productdetails/refrigerator"); 
});

app.get("/washingmachine", (req, res) => {
  res.render("productdetails/washingmachine"); 
});

app.get("/microwave", (req, res) => {
  res.render("productdetails/microwave"); 
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
