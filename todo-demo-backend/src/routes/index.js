const Router = require("express");
const authRoute = require("./auth.route");
const todoRoute = require("./todo.route");

const router = Router({ mergeParams: true });

router.use("/auth", authRoute);
router.use("/todos", todoRoute);

module.exports = router;

