const { Router } = require("express");
const authController = require("../controllers/auth.controller");

const authRouter = Router();

/**
 * @route POST /api/v1/auth/register
 * @desc Register a new user
 * @access Public
 * */
authRouter.post("/register", authController.registerUserController);

/**
 * @route POST /api/v1/auth/login
 * @description Login a user and return a JWT token
 * @access Public
 * */
authRouter.post("/login", authController.loginUserController);

module.exports = authRouter;
