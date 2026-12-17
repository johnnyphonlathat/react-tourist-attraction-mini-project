import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import trips from "./db.js";

const app = express();
const port = 4001;

app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/trips", (req, res) => {
  const keywords = req.query.keywords ?? "";
  if (typeof keywords !== "string") {
    return res.status(400).json({
      message: "The keywords parameter must be a string",
    });
  }

  const searchTerms = keywords
    .trim()
    .toLocaleLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const results =
    searchTerms.length === 0
      ? trips
      : trips.filter((trip) => {
          const searchableText = [
            trip.title,
            trip.description,
            ...trip.tags,
          ]
            .join(" ")
            .toLocaleLowerCase();

          return searchTerms.some((term) => searchableText.includes(term));
        });

  return res.json({
    data: results,
  });
});

app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
