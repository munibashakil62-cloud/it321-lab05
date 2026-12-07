const courses = [
    { id: 1, code: "IT-321", title: "Web Technologies", creditHours: 3 },
    { id: 2, code: "CS-301", title: "Database Systems", creditHours: 3 },
    { id: 3, code: "IT-311", title: "Computer Networks", creditHours: 3 }
];

let nextId = 4;

const getCourses = (req, res) => {
    res.json(courses);
};

const getCourseById = (req, res) => {
    const id = Number(req.params.id);
    const course = courses.find(c => c.id === id);

    if (!course) {
        return res.status(404).json({ message: "Course not found" });
    }

    res.json(course);
};

const createCourse = (req, res) => {
    const { code, title, creditHours } = req.body;

    if (!code || !title || !creditHours) {
        return res.status(400).json({ message: "Code, title and creditHours are required" });
    }

    const course = { id: nextId++, code, title, creditHours };
    courses.push(course);
    res.status(201).json(course);
};

const updateCourse = (req, res) => {
    const id = Number(req.params.id);
    const index = courses.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Course not found" });
    }

    const { code, title, creditHours } = req.body;

    courses[index] = { id, code, title, creditHours };
    res.json(courses[index]);
};

const deleteCourse = (req, res) => {
    const id = Number(req.params.id);
    const index = courses.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Course not found" });
    }

    const deletedCourse = courses.splice(index, 1);
    res.json({ message: "Course deleted", course: deletedCourse[0] });
};

module.exports = {
    getCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse
};