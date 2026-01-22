const express = require("express");
const cors = require("cors");

const gamesRoutes = require("./routes/games");

const app = express();
const PORT = 2500;

app.use(cors());
app.use(express.json());

app.use("/list", gamesRoutes);

app.get("/", (req, res) => {
    res.send("Eneba assignment API is running");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
