const routes = require('express').Router();
const {newToken} = require('../controlers/newToken');
const {checker} = require('../controlers/checkToken');


routes.post("/refresh-token",newToken );
routes.get("/checker-token",checker );

module.exports = routes;