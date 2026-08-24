const Joi = require("joi");
const { registerUser } = require("../services/authService");

const registerSchema = Joi.object({
    name: Joi.string().min(2).max(100).required(),

    email: Joi.string()
        .email()
        .required(),

    password: Joi.string()
        .min(8)
        .max(128)
        .required()
});

const register = async (req, res, next) => {
    try {
        const { error, value } = registerSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                error: {
                    message: error.details[0].message
                }
            });
        }

        const user = await registerUser(value);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                user
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    register
};