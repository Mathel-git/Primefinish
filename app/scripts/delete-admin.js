const mongoose = require("mongoose");

const MONGODB_URI=mongodb+srv://Prime:yoyKB9E7gpfUPSkT@primefinish-service.gbxwmfw.mongodb.net/primefinish?retryWrites=true&w=majority&appName=Primefinish-service

JWT_SECRET=your_long_random_secret_key;

async function run() {
  await mongoose.connect(MONGODB_URI);

  await mongoose.connection
    .collection("users")
    .deleteOne({
      email: "primefinishservice@gmail.com",
    });

  console.log("Admin deleted");

  process.exit(0);
}

run();