const Post = require("../models/postModel");
exports.createPost = async (req, res, next) => {
  try {
    const post = new Post(req.body);
    const savedPost = await post.save();
    if (!savedPost) {
      res.status(500).json({
        success: false,
        message: "Unexpected server/database failures",
      });
    }
    res.status(201).json({
      success: true,
      message: "post created successfully",
      data: savedPost,
    });
  } catch (error) {
    next(error);
  }
};
exports.getAllPost = async (req, res, next) => {
  try {
    const post = await Post.find().populate("author", "name email");
    if (!post) {
      res.status(404).json({
        success: false,
        message: "Post Data Not Found",
        data: post,
      });
    }
    res.status(201).json({
      success: true,
      message: "Post Retrieved Successfully",
      data: post,
    });
  } catch (error) {
    next(error);
  }
};
exports.getPostById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const post = await Post.findById(id).populate("author", "name email");
    if (!post) {
      res.status(404).json({ success: false, message: "Post Data Not Found" });
    }
    res.status(200).json({
      success: true,
      message: "Post Data Retrieved Successfully",
      data: post,
    });
  } catch (error) {
    next(error);
  }
};
exports.updatePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedPost = await Post.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    }).populate("author", "name email");
    if (!updatedPost) {
      res.status(404).json({ success: false, message: "Post Not Found" });
    }
    res.status(200).json({
      success: true,
      message: "Post Updates Successfully",
      data: updatedPost,
    });
  } catch (error) {
    next(error);
  }
};
exports.deletePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedPost = await Post.findByIdAndDelete(id);
    if (!deletedPost) {
      res.status(404).json({ success: false, message: "Post Not Found" });
    }
    res.status(200).json({
      success: true,
      message: "Post Deleted Successfully",
      data: deletedPost,
    });
  } catch (error) {
    next(error);
  }
};
