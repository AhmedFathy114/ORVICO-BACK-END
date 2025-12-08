import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { UserAuth } from "../middleware/UserAuthMiddleware.js";
import { LangMiddleware } from "../middleware/LangMiddleware.js";
import { customerLogin, customerSignup, forgetPass, resetPassword, logout, getUserByUserName, createWorkeraccount } from "../handlers/authHandler.js";
import { createAdminAccount } from "../handlers/authHandler.js";
import { getCustomerByUsername } from "../handlers/authHandler.js";

const routes = Router();
//http://Localhost:8100/api/auth/login
routes.post('/login', LangMiddleware, asyncHandler((customerLogin)))

//http://Localhost:8100/api/auth/signup
routes.post('/signup', LangMiddleware, asyncHandler((customerSignup)))

//http://Localhost:8100/api/auth/logout
routes.post('/logout', LangMiddleware, UserAuth, asyncHandler((logout)))

//http://Localhost:8100/api/auth/loginCustomer
// routes.post('/loginCustomer', LangMiddleware, asyncHandler((customerLogin)))

//http://Localhost:8100/api/auth/forget-pass
routes.post('/forget-pass', LangMiddleware, asyncHandler((forgetPass)))

//http://Localhost:8100/api/auth/reset-password
routes.post('/reset-password', LangMiddleware, asyncHandler((resetPassword)))

//http://Localhost:8100/api/auth/createWorkeraccount
routes.post('/createWorkeraccount', LangMiddleware, UserAuth, asyncHandler((createWorkeraccount)))

//http://Localhost:8100/api/auth/createadminaccount
routes.post('/createadminaccount', LangMiddleware, UserAuth, asyncHandler((createAdminAccount)))

//http://Localhost:8100/api/auth/getCustomerByUsername
routes.get('/getCustomerByUsername/:userName', LangMiddleware, asyncHandler((getCustomerByUsername)))


//Localhost:8100/api/auth/getUserByUserName
// routes.post('/getUserByUserName', LangMiddleware, asyncHandler((getUserByUserName)))

export default routes