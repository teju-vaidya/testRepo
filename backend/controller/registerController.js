import db from '../config/db.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const register = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "fill all the block" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Password does not match!" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      `INSERT INTO users (name,email,password) VALUES ('${name}','${email}','${hashedPassword}')`,
      (err, result) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res.status(400).json({ message: "user already exist!" });
          }
          return res.status(400).json({ message: err });
        }

        return res.status(201).json({ message: "Create successfully!" });
      }
    );
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

export const login = (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ message: "Fill all blocks!" });
    }

    db.query(`SELECT * FROM users WHERE email='${email}'`, async (err, result) => {
      if (err) return res.status(400).json({ message: err });

      if (result.length === 0) {
        return res.status(400).json({ message: "user not found!" });
      }

      const compare = await bcrypt.compare(password, result[0].password);

      if (!compare) {
        return res.status(400).json({ message: "Password is incorrect" });
      }

      const token = jwt.sign({ id: result[0].id }, "Hello", { expiresIn: "1m" });

      return res
        .status(200)
        .json({ message: "Login successfully!", token: token });
    });
  } catch ({ error }) {
    return res.status(500).json({ message: error });
  }
};