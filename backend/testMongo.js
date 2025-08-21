const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://alokt4377:Alok%404377..@cluster0.qwssk5k.mongodb.net/qrscanner")
.then(() => {
    console.log("✅ Connected to MongoDB Atlas!");
    process.exit(0);
})
.catch(err => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
});
