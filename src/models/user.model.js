import mongoose, { mongo } from "mongoose";
import hcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const { verify } = jwt;

const userSchema = new mongoose.Schema(
   {
      Username:{
         type:String,
         required:true,
         trim:true,
         unique:true
      },
      email: {
         type: String,
         required: true,
         unique:true,
         lowercase:true,
         trim:true,
      },
      password : {
         type: String,
         required: true,
         minlength: 6,
      },
      verify : {
         type: Boolean,
         default: false,
      },
   },
   {timestamps:true}
);

userSchema.pre('save', async function (next) {
   if (!this.isModified("password")) return next();
   this.password = await bcrypt.hash(this.password, 10);
   next();
});

userSchema.method.comparePassword = function (candidatePassword){
   return bcrypt.compare(candidatePassword, this.password);
};
/**
 * Const user = await userModel.findOne{email: 'test@test.com'}
 * user. comparePassword{'plaintextpassword'}, then(isMatch => {});
 */

const userModel = mongoose.model("user", userSchema);

export default userModel