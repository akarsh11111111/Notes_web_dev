// Importing the jsonwebtoken library for JWT operations
//jab bhi hamko middle ware bananna hota hai main reason ye hota hai ki ham apne code ko modular bana sake mtlb jab bhi ham multiple id banante hai jaise user and student jaise admin hoga .
// toh hamko ye chahiye ki hamare paas ek aisa middle ware ho jo ye check kare ki user admin hai ya student hai toh iske liye ham middle ware banate hai jo ki hamare code ko modular bana dega hamare code ko clean bana dega aur hamare code ko resulab le code hoga toh isliye ham middle ware banate hai . 
// agar mai ek project bnan rha hu toh mujhe yeh batao ki mai middle aware kab banaunga kis kis chiz ke liye banaunga main chiz hai ye mere ko batao ki mai middle ware kab banaunga
// 1. Authentication: Jab bhi hamko ye check karna hota hai ki user logged in hai ya nahi toh ham authentication middle ware banate hai mtlb yaha pe ham use krte hai jwt ko
// 2. Authorization jab bhi hamko ye chekc krna hota hai ki user ke pas specific resource ko access krna ka adhikhar ho toh ham authorization middle ware banate hai mltb yaha pe ham check krte hai ki user admin hia ya student hai 
// 3. logging jab bhi hamko ye chiz krna hota hai ki hamare application me kya kya ho rha hai ki kaun sa request aa rha hai kaun sa response ja rha hai toh ham logging middle ware banate hai
// 4. Error handling jab bhi hamko ye chiz krna hota hai ki hamare application me koi error aata hai toh ham error handling middle ware banate hai 
// 5. Data validation jab bhi hamko ye chiz krna hota hai ki hamare application me jo data aa rha hai wo valid hai ya nahi toh ham data validation middle ware banate hai

const jwt = require("jsonwebtoken") // importing jwt from "jsonwebtoken";
// Loading environment variables from .env file
require("dotenv").config();

// Middleware to authenticate user using JWT
exports.auth = (req, res, next) => {
    try {
        // Getting token from request body
        const token = req.body.token;
        // Alternative: Get token from cookies
        // const token = req.cookie.token 

        // If token is not present, send unauthorized response
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "token missing"
            })
        }

        // Try to verify the token
        try {
            // Decoding and verifying token using secret key
            const decode = jwt.verify(token, process.env.JWT_SECRET);

            // Logging decoded token data
            console.log(decode)

            // Attaching decoded user info to request object
            req.user = decode;
        }
        catch (e) {
            // If token is invalid, send unauthorized response
            return res.status(401).json({
                success: false,
                message: "token is invalid"
            })
        }

        // If everything is fine, proceed to next middleware
        next();
    }
    catch (err) {
        // If any error occurs, log it and send unauthorized response
        console.log(err)
        return res.status(401).json({
            success: false,
            message: "Something went wrong while verifying token"
        })
    }
}

// Middleware to check if user is Student
exports.isStudent = (req, res, next) => {
    try {
        // If user role is not Student, send unauthorized response
        if (req.user.role !== "Student") {
            return res.status(401).json({
                success: false,
                message: "This is a protect route for students you can not access it"
            })
        }
        // If user is Student, proceed to next middleware
        next();
    }
    catch (err) {
        // If any error occurs, send server error response
        return res.status(500).json({
            success: false,
            message: "User Role is not Matching ,user role is not matching"
        })
    }
}

// Middleware to check if user is Admin
exports.isAdmin = (req, res, next) => {
    try {
        // If user role is not Admin, send unauthorized response
        if (req.user.role !== "Admin") {
            return res.status(401).json({
                success: false,
                message: "This is a protect route for Admins,you can not access it"
            })
        }
        // If user is Admin, proceed to next middleware
        next();
    }
    catch (err) {
        // If any error occurs, send server error response
        return res.status(500).json({
            success: false,
            message: "User Role is not Matching"
        })
    }
}