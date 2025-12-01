const express = require('express');
const app = express();
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const jwt = require("jsonwebtoken");   // <-- NEW (for tokens)
const userService = require("./user-service.js");

const HTTP_PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(cors());

/*******************************
   AUTHENTICATION MIDDLEWARE
*******************************/
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];

    if (!authHeader) return res.status(401).json({ message: "Missing Authorization header" });

    const token = authHeader.split(' ')[1];

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ message: "Invalid or expired token" });

        req.user = user;  // store decoded payload
        next();
    });
}

/*******************************
        REGISTER ROUTE
*******************************/
app.post("/api/user/register", (req, res) => {
    userService.registerUser(req.body)
        .then((msg) => {
            res.json({ "message": msg });
        })
        .catch((msg) => {
            res.status(422).json({ "message": msg });
        });
});

/*******************************
         LOGIN ROUTE
*******************************/
app.post("/api/user/login", (req, res) => {
    userService.checkUser(req.body)
        .then((user) => {

            // Payload inside the token
            const payload = {
                _id: user._id,
                userName: user.userName
            };

            // Create JWT token
            const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });

            res.json({
                message: "Login successful",
                token: token  // <-- IMPORTANT
            });

        })
        .catch(msg => {
            res.status(422).json({ "message": msg });
        });
});

/*******************************
     PROTECTED ROUTES BELOW
*******************************/

app.get("/api/user/favourites", authenticateToken, (req, res) => {
    userService.getFavourites(req.user._id)
        .then(data => {
            res.json(data);
        })
        .catch(msg => {
            res.status(422).json({ error: msg });
        });
});

app.put("/api/user/favourites/:id", authenticateToken, (req, res) => {
    userService.addFavourite(req.user._id, req.params.id)
        .then(data => {
            res.json(data);
        })
        .catch(msg => {
            res.status(422).json({ error: msg });
        });
});

app.delete("/api/user/favourites/:id", authenticateToken, (req, res) => {
    userService.removeFavourite(req.user._id, req.params.id)
        .then(data => {
            res.json(data);
        })
        .catch(msg => {
            res.status(422).json({ error: msg });
        });
});

/*******************************
       START SERVER
*******************************/
userService.connect()
    .then(() => {
        app.listen(HTTP_PORT, () => {
            console.log("API listening on: " + HTTP_PORT);
        });
    })
    .catch((err) => {
        console.log("unable to start the server: " + err);
        process.exit();
    });
