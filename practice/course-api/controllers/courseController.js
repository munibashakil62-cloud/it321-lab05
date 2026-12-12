
const { sql, poolPromise } = require("../db");

const getCourses = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query(`
            SELECT id, code, title,
                   credit_hours AS creditHours,
                   department_id AS departmentId,
                   semester
            FROM dbo.courses
            ORDER BY id
        `);

        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getCourseById = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input("id", sql.Int, Number(req.params.id))
            .query(`
                SELECT id, code, title,
                       credit_hours AS creditHours,
                       department_id AS departmentId,
                       semester
                FROM dbo.courses
                WHERE id = @id
            `);

        if (result.recordset.length === 0) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.json(result.recordset[0]);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const createCourse = async (req, res) => {
    try {
        const { code, title, creditHours, departmentId, semester } = req.body;

        if (!code || !title || creditHours == null) {
            return res.status(400).json({
                message: "Code, title and creditHours are required"
            });
        }

        const pool = await poolPromise;
        const result = await pool.request()
            .input("code", sql.VarChar(20), code)
            .input("title", sql.VarChar(150), title)
            .input("creditHours", sql.Int, Number(creditHours))
            .input("departmentId", sql.Int, departmentId ?? null)
            .input("semester", sql.Int, semester ?? null)
            .query(`
                INSERT INTO dbo.courses
                    (code, title, credit_hours, department_id, semester)
                OUTPUT INSERTED.id, INSERTED.code, INSERTED.title,
                       INSERTED.credit_hours AS creditHours,
                       INSERTED.department_id AS departmentId,
                       INSERTED.semester
                VALUES
                    (@code, @title, @creditHours, @departmentId, @semester)
            `);

        res.status(201).json(result.recordset[0]);

    } catch (err) {
        const errorMessage = (err.message || "").toLowerCase();

        if (
            err.number === 2627 ||
            err.number === 2601 ||
            errorMessage.includes("unique key constraint") ||
            errorMessage.includes("duplicate key")
        ) {
            return res.status(409).json({
                message: "Course code already exists"
            });
        }

        if (err.number === 547) {
            return res.status(400).json({
                message: "Invalid department ID or course data"
            });
        }

        console.log("SQL ERROR:", err);
        res.status(500).json({ message: err.message });
    }
};

const updateCourse = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { code, title, creditHours } = req.body;

        if (!code || !title || creditHours == null) {
            return res.status(400).json({
                message: "Code, title and creditHours are required"
            });
        }

        const pool = await poolPromise;
        const result = await pool.request()
            .input("id", sql.Int, id)
            .input("code", sql.VarChar(20), code)
            .input("title", sql.VarChar(150), title)
            .input("creditHours", sql.Int, Number(creditHours))
            .query(`
                UPDATE dbo.courses
                SET code = @code,
                    title = @title,
                    credit_hours = @creditHours
                OUTPUT INSERTED.id, INSERTED.code, INSERTED.title,
                       INSERTED.credit_hours AS creditHours,
                       INSERTED.department_id AS departmentId,
                       INSERTED.semester
                WHERE id = @id
            `);

        if (result.recordset.length === 0) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.json(result.recordset[0]);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const deleteCourse = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input("id", sql.Int, Number(req.params.id))
            .query(`
                DELETE FROM dbo.courses
                OUTPUT DELETED.id, DELETED.code, DELETED.title
                WHERE id = @id
            `);

        if (result.recordset.length === 0) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.json({
            message: "Course deleted",
            course: result.recordset[0]
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = {
    getCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse
};
