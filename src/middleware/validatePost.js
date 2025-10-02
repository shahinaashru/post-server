const Joi = require("joi");

// Define the schema for Post
const postValidationSchema = Joi.object({
  title: Joi.string().trim().min(3).required().messages({
    "string.empty": "Title is required",
  }),
  content: Joi.string().trim().min(10).required().messages({
    "string.empty": "Content is required",
  }),
  author: Joi.string().length(24).hex().required().messages({
    "string.length": "Author must be a valid ObjectId",
    "string.hex": "Author must be a valid ObjectId",
    "any.required": "Author is required",
  }),
  status: Joi.string()
    .valid("Draft", "Published", "Archived")
    .insensitive()
    .required(),
});

// Middleware function
function validatePost(req, res, next) {
  const { error } = postValidationSchema.validate(req.body, { convert: true });

  if (error) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      error: error.details[0].message,
    });
  }

  next();
}

module.exports = validatePost;
