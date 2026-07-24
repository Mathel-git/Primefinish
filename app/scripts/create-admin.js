const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

mongoose.connect(
  process.env.MONGODB_URI
);

const UserSchema =
  new mongoose.Schema({
    name: String,
    email: String,
    password: String,
  });

const User =
  mongoose.model(
    "User",
    UserSchema
  );

async function run() {
  const hashed =
    await bcrypt.hash(
      "Admin123!",
      10
    );

  await User.create({
    name: "PrimeFinish Admin",
    email:
      "primefinishservice@gmail.com",
    password: hashed,
  });

  console.log(
    "Admin Created"
  );

  process.exit();
}

run();