const userService = require("../2_application/user.service");

exports.register = async (req, res) => {
  try {
    const user = await userService.register(req.body);
    res.status(201).json({
      message: "User registered successfully",
      data: user,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
};

exports.login = async (req, res) => {
  try {
    const result = await userService.login(
      req.body.email,
      req.body.password
    );

    res.status(200).json({
      message: "Login successful",
      token: result.token,
      user: result.user,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
};