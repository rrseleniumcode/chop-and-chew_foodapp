console.log("🔥 SERVER FILE LOADED");

const express = require("express");

const cors = require("cors");

const mongoose = require("mongoose");

const app = express();

app.use(cors());

app.use(express.json());

/* MongoDB Connection */

mongoose.connect("mongodb+srv://riturajshrivastava13_db_user:rNPXBOUnSq6f5AaX@cluster0.rqpn40h.mongodb.net/?appName=Cluster0")

.then(() => {

    console.log("MongoDB Connected");

})

.catch((error) => {

    console.log(error);

});

/* User Schema */

const userSchema = new mongoose.Schema({

    email: String,

    password: String
});

const User = mongoose.model("User", userSchema);

/* Home Route */

app.get("/", (req, res) => {

    res.send("Chop and Chew Backend Running");
});

/* Registration Route */

app.post("/register", async (req, res) => {

    console.log("Register API Hit");

    try {

        const { email, password } = req.body;

        const newUser = new User({

            email: email,

            password: password
        });

        await newUser.save();

        console.log("User Saved To Database");

        res.json({

            message: "Registration Successful"
        });

    } catch(error) {

        console.log(error);

        res.status(500).json({

            message: "Registration Failed"
        });
    }
});

/* Server Start */

app.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const existingUser = await User.findOne({

            email: email,
            password: password
        });

        if (existingUser) {

            res.json({

                message: "Hello User, Welcome to Chop & Chew"
            });

        } else {

            res.status(401).json({

                message: "Invalid Email or Password"
            });
        }

    } catch(error) {

        console.log(error);

        res.status(500).json({

            message: "Login Failed"
        });
    }
});

app.listen(5000, () => {

    console.log("Server running on port 5000");
});