import "dotenv/config";
import app from "./src/app.js"
import connectDB from "./db/index.js"

const PORT = process.env.PORT || 3000;

connectDB()
   .then(() => {
      app.listen(PORT,() => {
         console.log(`Server running on port ${PORT}`);
      });
   } )
   .catch((err)=> {
      console.error("MongoDB connection failed:", err);
      process.exit(1);
   } )