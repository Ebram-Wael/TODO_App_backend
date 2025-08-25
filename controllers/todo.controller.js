const ToDo = require("../modules/ToDo");

exports.createToDo = async (req, res) => {
    try {
        const { user, title, status } = req.body;
        const newToDo = new ToDo({ user, title, status });
        await newToDo.save();
        if (!newToDo) {
            return res.status(400).json({ message: "ToDo not created" });
        }
        res.status(201).json(newToDo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


exports.getAllToDos = async (req, res) => {
    try {
        const { limit, skip } = req.query;
        const todos = await ToDo.find().limit(parseInt(limit) || 10).skip(parseInt(skip) || 0).populate('user', '-_id username email');   ;
        if (!todos) {
            return res.status(404).json({ message: "No ToDos found" });
        }
        res.status(200).json(todos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


exports.getToDoById = async (req, res) => {
    try {
        const { id } = req.params;
        const todo = await ToDo.findById(id).populate('user', 'username email');
        if (!todo) {
            return res.status(404).json({ message: "ToDo not found" });
        }
        res.status(200).json(todo);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.updateToDoById = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        const updatedToDo = await ToDo.findByIdAndUpdate(id, updates, { new: true });
        if (!updatedToDo) {
            return res.status(404).json({ message: "ToDo not found" });
        }
        res.status(200).json(updatedToDo);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.deleteToDoById = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedToDo = await ToDo.findByIdAndDelete(id);
        if (!deletedToDo) {
            return res.status(404).json({ message: "ToDo not found" });
        }
        res.status(200).json({ message: "ToDo deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}



