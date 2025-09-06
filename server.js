import express from "express";
import kuchbhi from "./userRoute.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

mongoose
  .connect(process.env.MONGODB_URI, {})
  .then(() => {
    console.log("MongoDb connected");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDb", err);
  });

const app = express();

app.use(express.json());

app.listen(process.env.PORT, () => {
  console.log(`Port Running on ${process.env.PORT}`);
});

app.use("/api", userRoute);
app.use("/search", userRoute);

app.use("/delete", userRoute);

app.use("/update", userRoute);
