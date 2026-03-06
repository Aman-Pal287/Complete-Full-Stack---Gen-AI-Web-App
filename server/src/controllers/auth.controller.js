const userModel = require("../models/user.models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { jwtSecret, jwtExpiration } = require("../config/config");

/**
 * @name registerUserController
 * @route POST /api/v1/auth/register
 * @desc Register a new user
 * @access Public
 * */
async function registerUserController(req, res) {
  const { username, name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400).json({ message: "all feilds are required" });
  }

  const isUserAlreadyExist = await userModel.findOne({
    $or: [{ email }, { username }],
  });

  if (isUserAlreadyExist) {
    return res.status(400).json({ message: "user already exist" });
  }

  const hash = await bcrypt.hash(password, 10);

  const newUser = await userModel.create({
    username: username,
    name: name,
    email: email,
    password: hash,
  });

  const token = jwt.sign(
    { _id: newUser._id, user: newUser.username },
    jwtSecret,
    { expiresIn: jwtExpiration },
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "User registered successfully",
    user: {
      id: newUser._id,
      username: newUser.username,
      name: newUser.name,
      email: newUser.email,
    },
  });

  // const { username, name, email, password } = req.body;

  // if (!name || !email || !password) {
  //   return res.status(400).json({ message: "All fields are required" });
  // }

  // const isUserExist = await userModel.findOne({
  //   $or: [{ username }, { email }],
  // });

  // if (isUserExist) {
  //   /* isUserAlreadyExists.username == username*/
  //   return res.status(400).json({ message: "User already exists" });
  // }

  // const hash = await bcrypt.hash(password, 10);

  // const newUser = await userModel.create({
  //   username: username,
  //   name: name,
  //   email: email,
  //   password: hash,
  // });

  // const token = jwt.sign(
  //   { id: newUser._id, user: newUser.username },
  //   jwtSecret,
  //   {
  //     expiresIn: jwtExpiration,
  //   },
  // );

  // res.cookie("token", token);

  // res.status(201).json({
  //   message: "User registered successfully",
  //   user: {
  //     id: newUser._id,
  //     username: newUser.username,
  //     name: newUser.name,
  //     email: newUser.email,
  //   },
  // });

  0.3;
}

/**
 * @route POST /api/v1/auth/login
 * @description Login a user and return a JWT token
 * @access Public
 * */
async function loginUserController(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email });

  if (!user) {
    return res.status(400).json({ message: "Invaliud email or password" });
  }

  const isPasswordValid = await bcrypt.compare(password, user.passrod);

  if (isPasswordValid) {
    return res.status(400).json({ message: "Invalid email or password" });
  }

  const token = jwt.sign({ id: username._id, user: user.username }, jwtSecret, {
    expiresIn: jwtExpiration,
  });

  res.cookie("token", token);

  res.status(200).json({
    message: "user logged in successfully",
    user: {
      id: user._id,
      username: user.username,
      name: user.name,
      email: user.email,
    },
  });
}

module.exports = {
  registerUserController,
  loginUserController,
};
