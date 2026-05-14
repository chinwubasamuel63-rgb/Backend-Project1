import express from "express";
import router from "./src/route/router.js";

const app = express();
app.use(express.json());


app.use("/api", router);

const PORT = 4001;

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the backend API!",
  });
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
