const express = require("express");
const logger = require("./middleware/logger");
const noticeRoutes = require("./routes/noticeRoutes");

const app = express();

app.use(logger);
app.use(express.json());

app.use("/notices", noticeRoutes);

app.listen(3000, () => {
    console.log("Demo API on http://localhost:3000");
});