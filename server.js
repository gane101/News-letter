require("dotenv").config();

const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors()); // Allow requests from your frontend

app.get("/news", async (req, res) => {
    const { q, pageSize = 20, language = "en" } = req.query;

    const response = await axios.get("https://newsapi.org/v2/everything", {
        params: {
            q,
            pageSize,
            language,
            sortBy: "publishedAt",
            apiKey: process.env.NEWS_API_KEY
        }
    });

    res.json(response.data);
});

app.listen(process.env.PORT || 3000, () => {
    console.log(`Server running on port ${process.env.PORT || 3000}`);
});
