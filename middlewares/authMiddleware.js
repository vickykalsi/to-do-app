import jwt from "jsonwebtoken";
import env from "dotenv";
env.config();

export function authMiddleware(req, res, next) {
  const token = req.cookies?.token;
  if (!token) {
    return res.render("./loginPage", { info: "Please login again" });
  }
  else {
    jwt.verify(token, process.env.JWT_SECRET_KEY, (err, decoded) => {
      if (err)
        return res.render("./loginPage", { info: "Session expired!, please login again" });
      else
        return next();
    });
  }
}