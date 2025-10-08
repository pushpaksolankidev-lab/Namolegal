const mongoose = require('mongoose')
const userModel = require("../models/user.model");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userRegister = async (req, res) => {
    try {
        let { firstName, lastName, email, password } = req.body;
        const userExists = await userModel.findOne({ email });
        if (userExists) {
            return res.status(400).json({ error: 'Email already in use' });
        }
        // console.log("User does not exist, creating user", userExists);
        const hashedPassword = await bcrypt.hash(password, 10);
        let obj = {
            firstName,
            lastName,
            email,
            password: hashedPassword,
            image: req.file ? req.file.path : null,
        }
        const create = await userModel.create(obj);
        if (create) {
            return res.status(201).json({ message: "User created successfully", data: create });
        } else {
            return res.status(400).json({ error: "Failed to create User" });
        }
    } catch (error) {
        console.error("Registration error:", error);
        return res.status(500).json({ error: error.message || "Internal Server Error" });
    }

}

const userLogin = async (req, res) => {
    try {
        let { email, password } = req.body
        if (!email) {
            return res.status(200).send({ status: 0, message: "Please enter email" })
        }
        if (!password) {
            return res.status(200).send({ status: 0, message: "Please enter password" })
        }
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: 'Email already in use' });
        }
        console.log("User does not exist, creating user", user);
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
        let addToken = await userModel.findOneAndUpdate({ email }, { token: token }, { new: true })
        // console.log("token", addToken)
        res.status(200).json({ msg: 'Login successful', data: addToken });

    } catch (error) {

        return res.status(500).json({ error: error.message || "Internal Server Error" });
    }
}
const userList = async (req, res) => {
    try {
        const user = await userModel.find();
        if (user) {
            return res.status(201).json({ data: user });
        } else {
            return res.status(404).json({ error: "User not found" });
        }
    } catch (error) {
        // console.error("Registration error:", error);
        return res.status(500).json({ error: error.message || "Internal Server Error" });
    }
}
const userListID = async (req, res) => {
    try {

        const userID = await userModel.findById(req.params.id);
        if (userID) {
            return res.status(201).json(userID);
        } else {
            return res.status(404).json({ error: "User not found" });
        }
    } catch (error) {
        return res.status(500).json({ error: error.message || "Internal Server Error" });
    }
}
const userUpdate = async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await userModel.findByIdAndUpdate({ _id: id }, req.body, { new: true });
        if (updated) {
            return res.status(201).send({ msg: "Update user successfully", updated });
        } else {
            return res.status(404).send({ error: "User not found" })
        }

    } catch (error) {
        return res.status(500).send({ error: error.message || "Internal Server Error" });
    }
}
const userDelete = async (req, res) => {
    try {

        const { id } = req.params;
        const userDelete = await userModel.findByIdAndDelete({ _id: id, });
        if (userDelete) {
            return res.status(201).send({ msg: "User deleted" });
        } else {
            return res.status(404).send({ error: "User not found" });
        }

    } catch (error) {
        return res.status(500).send({ error: error.message || "Internal Server Error" });
    }
}
module.exports = {
    userRegister,
    userList,
    userListID,
    userLogin,
    userUpdate,
    userDelete
}