import mongoose from "mongoose";
import bcrypt from "bcrypt";
const schema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    age: {
      type: Number,
      min: 0,
    },
    password: {
      type: String,
      require: true,
      unique: true,
      minlength: 8,
    },
  },
  {
    timestamps: true,
  }
);

schema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }

  this.password = await bcrypt.hash(this.password, 10);
  next();
});

schema.pre("findOneAndUpdate", async function (next) {
  const update = this.getUpdate();
  if (update.password) {
    update.password = await bcrypt.hash(update.password, 10);
  }
  next();
});

schema.pre("insertMany", async function (next) {
  const docs = arguments[0];
  if (Array.isArray(docs)) {
    for (let doc of docs) {
      if (doc.password) {
        doc.password = await bcrypt.hash(doc.password, 10);
      }
    }
  }
});

const user = mongoose.model("user", schema);
export default user;
