import Users from "../models/usersModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
  try {
    const { userName, email, password } = req.body;
    if (!userName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (await Users.findOne({ email })) {
      return res.status(400).json({ message: `${email} already exists` });
    }

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      await Users.create({ userName, email, password: hashedPassword });
      res
        .status(201)
        .json({ message: `${userName} registered successfully`, status: 201 });
    }

    // console.log(userName, email, password);
  } catch (error) {
    res.status(500).json({ message: error.message, status: 500 });
  }
};

export const loginUser = async (req, res) => {
  if (!req.body.email || !req.body.password) {
    return res
      .status(400)
      .json({ message: "All fields are required", status: 400 });
  }

  try {
    const { email, password } = req.body;
    // console.log(email, password);
    const user = await Users.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ message: `${email} not found`, status: 400 });
    }

    bcrypt.compare(password, user.password, (err, result) => {
      if (err) {
        return res
          .status(400)
          .json({ message: "Invalid password", status: 400 });
      }

      if (result) {
        const token = jwt.sign(
          { id: user._id, email: user.email },
          process.env.JWT_SECRET,
          {
            expiresIn: "1h",
          }
        );
        return res
          .status(200)
          .json({ message: "Login successful", status: 200, token, user });
      }

      return res.status(400).json({ message: "Invalid password", status: 400 });
    });

    // console.log(user);
  } catch (error) {
    res.status(500).json({ message: error.message, status: 500 });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await Users.find();
    res
      .status(200)
      .json({ status: 200, message: "Users fetched successfully", users });
  } catch (error) {
    res.status(500).json({ message: error.message, status: 500 });
  }
};
