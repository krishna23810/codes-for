const routes = require('express').Router();
const { register, login } = require('../controlers/userControler');

routes.post("/register",register );
routes.post("/login",login );

module.exports = routes;