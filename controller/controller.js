import userModel from "../schema/schema.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const registerProfile = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.json({
        success: false,
        message: "Please fill the all input",
      });
    }
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Please enter strong Password",
      });
    }
    const existing = await userModel.findOne({ email });
    if (existing) {
      return res.json({ success: false, message: "Email Already exist" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = new userModel({ name, email, password: hashedPassword });
    await newUser.save();
    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SCRETE);
    return res.json({
      success: true,
      message: "User Register Successfull",
      token,
      user: { id: newUser._id, name: newUser.name, email: newUser.email },
    });
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: "failed to register" });
  }
};
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.json({
        success: false,
        message: "Please provide mail and passdord",
      });
    }
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "Invalid email" });
    }
    const ismatchingpassword = await bcrypt.compare(password, user.password);
    if (!ismatchingpassword) {
      return res.json({ success: false, message: "Invalid password" });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SCRETE);
    return res.json({
      success: true,
      message: "Loging successfull",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: "failed to login" });
  }
};

const getProfile = async (req, res) => {
  try {
    const userId = req.user;
    const user = await userModel.findById(userId).select("-password");
    if (!user) {
      return res.json({ success: false, message: "not fount" });
    }
    return res.json({ success: true, user });
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
};

export { registerProfile, login, getProfile };
