const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { Op } = require("sequelize");
const db = require("../models");
const { ok, fail, handleError } = require("../utils/response");
const { PIN_RE } = require("../utils/validasi");
const { User, RefreshToken, StoreProfile } = db;

const sha = (t) => crypto.createHash("sha256").update(t).digest("hex");
const signAccess = (u) =>
  jwt.sign({ id: u.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || "15m" });
const profil = (u) => ({ id: u.id, nama: u.nama, role: u.role });



 
   




