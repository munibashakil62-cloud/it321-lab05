
const { poolPromise } = require("./db");

poolPromise
    .then(async (pool) => {
        const result = await pool.request().query("SELECT * FROM Courses");

        console.log("Courses Data:");
        console.log(result.recordset);

        await pool.close();
    })
    .catch((error) => console.error("Connection failed:", error.message));
