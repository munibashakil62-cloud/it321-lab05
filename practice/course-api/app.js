const express = require("express");
const courseRoutes = require("./routes/courseRoutes");

const app = express();

app.use(express.json());

app.use("/courses", courseRoutes);

app.listen(3000, () => {
    console.log("Course API running on http://localhost:3000");
});
