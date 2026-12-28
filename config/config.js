require("dotenv").config();
const pg = require("pg");

pg.types.setTypeParser(1700, parseFloat);

