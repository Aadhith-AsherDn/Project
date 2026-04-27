import users from "../data/data.js";


export const getUsers = (req, res) => {
    let result = [...users];

    // Sorting
    if (req.query.sort) {
        const key = req.query.sort;
        result.sort((a, b) => a[key].localeCompare(b[key]));
    }

    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || result.length;
    const start = (page - 1) * limit;
    const end = start + limit;

    res.status(200).json({
        total: result.length,
        page,
        limit,
        data: result.slice(start, end)
    });
};


export const getUserById = (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json(user);
};


export const createUser = (req, res) => {
    const { name, role } = req.body;

    if (!name || !role) {
        return res.status(400).json({ error: "Invalid input" });
    }

    const newUser = {
        id: users.length + 1,
        name,
        role
    };

    users.push(newUser);

    res.status(201).json(newUser);
};


export const updateUser = (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    const { name, role } = req.body;

    if (!name || !role) {
        return res.status(400).json({ error: "Invalid input" });
    }

    user.name = name;
    user.role = role;

    res.status(200).json(user);
};


export const deleteUser = (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id));

    if (index === -1) {
        return res.status(404).json({ error: "User not found" });
    }

    users.splice(index, 1);

    res.status(200).json({ message: "User deleted" });
};


export const getStats = (req, res) => {
    res.status(200).json({
        totalUsers: users.length
    });
};