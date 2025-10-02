const Joi = require("joi");

// Schema for creating a new user
const createUserSchema = Joi.object({
  name: Joi.string().trim().min(3).required().messages({
    "string.empty": "Name is required",
    "string.min": "Name must be at least 3 characters",
  }),
  email: Joi.string()
    .trim()
    .email({ tlds: { allow: false } })
    .required() // validate format properly
    .messages({
      "string.empty": "Email is required",
      "string.email": "Email must be a valid email address",
    }),
  password: Joi.string()
    .min(8)
    .pattern(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])"))
    .required()
    .messages({
      "string.empty": "Password is required",
      "string.min": "Password must be at least 8 characters",
      "string.pattern.base":
        "Password must contain at least one uppercase letter,one lowercase letter, one number, and one special character",
    }),
});

// Middleware to validate user creation
function validateUser(req, res, next) {
  const { error } = createUserSchema.validate(req.body, { convert: true });
  if (error) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      error: error.details[0].message,
    });
  }
  next();
}

module.exports = validateUser;
