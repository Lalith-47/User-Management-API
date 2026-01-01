import mongoose from "mongoose";
import chalk from "chalk";
export async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(chalk.cyanBright(`MongoDB Connected ✅`));
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
}
