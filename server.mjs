import "dotenv/config";
import express from "express";
import chalk from "chalk";
import { connectDB } from "./db.mjs";
import userRouter from "./routes/routes.user.mjs";
import signin from "./routes/router.signin.mjs";
const app = express();
app.use(express.json());
await connectDB();
app.use("/signin", signin);
app.use("/users", userRouter);
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(
    chalk.green(`Server running on port`),
    chalk.blueBright(`${PORT}`)
  );
});
