import User from "../model/user.js";

export async function handleLogin(req, res) {
  const { username, password } = req.body;
  console.log(username);
  console.log(`password :${password}`);
  const user = await User.findOne({
    username: username,
    password: password,
  });
  console.log("user ",user);
  if (user) {

    return res.status(200).json({ message: "User Find." });
  }
}
