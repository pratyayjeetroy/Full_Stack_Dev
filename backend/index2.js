import express from "express";
import cors from "cors";
const app = express();
import mongoose from "mongoose"; // Changed to ES module syntax
import auth_token from './Route/auth_token.js';

 
app.use(cors());
app.use(express.json());
 

// const uploadRouter = require("./route/upload.js");
 
const PORT = 5010;
const DB = "mongodb+srv://pratyayroy9051:roypratyay@youtube.lx2yqmu.mongodb.net/SkinDisease";
 
mongoose
  .connect(DB)
  .then(() => {
    console.log("App connected to database");
    app.listen(PORT, () => {
      console.log(`App is listening on port: ${PORT}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
 

app.use('/auth',auth_token)