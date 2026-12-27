const userRouter = require("express").Router();
const User = require("../models/user");
const bcrypt = require("bcrypt");
const { userExtractor } = require("../utils/middleware");

userRouter.post("/", async (req, res, next) => {
    try {
        const { username, name, password } = req.body;

        if (
            typeof username !== "string" ||
            username.length < 3 ||
            typeof password !== "string" ||
            password.length < 3
        ) {
            return res.status(422).json({
                error: "username and password should be atleast 3 characters long",
            });
        }

        const saltRounds = 10;
        const passwordHash = await bcrypt.hash(password, saltRounds);

        const user = new User({
            username,
            name,
            passwordHash,
        });

        const savedUser = await user.save();

        res.status(201).json(savedUser);
    } catch (error) {
        next(error);
    }
});

userRouter.get("/", userExtractor, async (req, res) => {
    const users = await User.find({ username: { $ne: req.user.username } });
    const result = users.map((u) => {
        const { blogs, ...rest } = u.toJSON();
        return { ...rest, blogCount: blogs.length };
    });
    res.json(result);
});

userRouter.get("/:id", userExtractor, async (req, res) => {
    const userDetail = await User.findById(req.params.id).populate("blogs");
    if (!userDetail) {
        return res.status(404).json({ error: "User not found" });
    }
    res.json(userDetail);
});

module.exports = userRouter;
