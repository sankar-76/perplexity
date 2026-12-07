import userModel from "../models/user.model.js"
import jwt from "jsonwebtoken"

export async function register(req,res) {
   const {username, email, password} = req.vody;
   const isUserAlreadyExists = await userModel.findOne({
      $or : [{email}, {username}]
   })
   if (isUserAlreadyExists) {
      return res.status(400).json({
         message: "User with this email or username already exists",
         sucess: false,
         err: "User already exists"
      })
   }
}