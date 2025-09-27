const express = require('express');
const router = express.Router();

//import controller
const {createTodo} = require("../controller/createTodo");
const {getTodo, getTodoById} = require("../controller/getTodo");
const {updateTodo} = require("../controller/updateTodo");
const {deleteTodo} = require("../controller/deleteTodo");
//define api routs.
router.post("/createTodo", createTodo);// "/createTodo" is the path which is maped with controller.
router.get("/getTodos", getTodo) ;
router.get("/getTodos/:id",getTodoById);
router.put("/updateTodo/:id", updateTodo);
router.delete("/deleteTodo/:id", deleteTodo);

module.exports = router;