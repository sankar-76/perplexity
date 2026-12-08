import userModel from "../models/user.model.js"
import jwt from "jsonwebtoken"
import { sendEmail } from "../services/mail.services.js";


export async function register(req,res) {
   const { username, email, password} = req.body;
   const isUserAlreadyExists = await userModel.findOne({
      $or : [{email}, {username}]
   })
   if (isUserAlreadyExists) {
      return res.status(400).json({
         message: "User with this email or username already exists",
         sucess: false,
         err: "User already exists"
      }
   )
      
   }
   const user = await userModel.create({username, email,password})
   await sendEmail({
      to:email,
      subject: "Welcome to perplexity",
      html : `<p>Hi ${username}, </p>
      <p> Thnakyou for registering at <strong>perplexity </strong>, We're excited to have you on bord!</p> <p> Best regards, <br> The perplexity Team </p> `
   })
   res.status(201).json({
      message: "User registered sucessfully",
      sucess :true,
      user :{
         id: user._id,
         username: user.username,
         email: user.email

      }
   })

}