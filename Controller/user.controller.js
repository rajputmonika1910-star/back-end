const { request } = require("http")
const User = require("../Schemas/user.Schema")

 async function signUp(req, res) {
  //   const { name, email, password } = req.body;
  //step-1 get data from client using req.body
  const data = req.body;

  //step-2 store data into database
  const user = new User(data);
  await user.save();

    res.status(200).json({ message: "User Created Successfully", data: user});
}

async function login(req,res) {}

async function profile(req,res) {}

module.exports = { signUp , login , profile};