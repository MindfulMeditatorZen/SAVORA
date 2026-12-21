const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    foursquareConfigured: Boolean(process.env.FOURSQUARE_API_KEY),
  });
});


// Restaurant search endpoint
app.get("/api/restaurants", async (req, res) => {
  console.log("Restaurant endpoint reached!");
  console.log("Search query:", req.query.query);
  console.log("Search location:", req.query.near);

  try {
    if (!process.env.FOURSQUARE_API_KEY) {
      console.error("Foursquare API key is missing!");

      return res.status(500).json({
        message: "API key is missing from environment variables"
      });
    }

    const { query = "restaurant", near = "Lagos, Nigeria" } = req.query;

    const params = new URLSearchParams({
      query,
      near,
      limit: "20",
      sort: "RATING"
    });

    const response = await fetch(
      `https://places-api.foursquare.com/places/search?${params}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${process.env.FOURSQUARE_API_KEY}`,
          "X-Places-Api-Version": "2025-06-17",
          Accept: "application/json"
        }
      }
    );

    console.log("Foursquare status:", response.status);

    const data = await response.json();

    console.log("Foursquare response:", JSON.stringify(data, null, 2));

    if (!response.ok) {
      return res.status(response.status).json({
        message: data.message || "Foursquare request failed",
        details: data
      });
    }

    console.log("Number of results:", data.results?.length ?? 0);

    return res.json(data.results ?? []);

  } catch (error) {
    console.error("Restaurant API error:", error);

    return res.status(500).json({
      message: error.message || "Something went wrong"
    });
  }
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
