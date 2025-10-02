const User = require("../models/userModel");
exports.createUser = async (req, res, next) => {
  try {
    const user = new User(req.body);
    const savedUser = user.save();
    if (!savedUser) {
      res.status(500).json({
        success: false,
        message: "Unexpected server/database failures",
      });
    }
    return res.status(201).json({
      success: true,
      message: "user is created succesfully",
      data: savedUser,
    });
  } catch (error) {
    next(error);
  }
};
exports.getAllUser = async (req, res, next) => {
  try {
    const user = await User.find().select("-password");
    if (!user) {
      res.status(404).json({
        success: false,
        message: "Users Data Not Found",
        data: user,
      });
    }
    res.status(200).json({
      success: true,
      message: "Users Data Retrieved Succesfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
exports.getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id).select("-password");
    if (!user) {
      res.status(404).json({
        success: false,
        message: "User Data Not Found",
      });
    }
    res.status(200).json({
      success: true,
      message: "User Data Retrieved Successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
exports.updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedUser = await User.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    }).select("-password");
    if (!updatedUser) {
      res.status(404).json({ success: false, message: "something went wrong" });
    }
    res.status(200).json({
      success: true,
      message: "User Updated Successfully",
      data: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};
exports.deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      res.status(404).json({ success: false, message: "User Not Found" });
    }
    res.status(200).json({
      success: true,
      message: "User Deleted Successfully",
      data: deletedUser,
    });
  } catch (error) {
    next(error);
  }
};
