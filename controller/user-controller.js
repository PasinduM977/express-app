const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "expressdb",
});

connection.connect();

const { generateToken, verifyToken } = require("../utill/login-util");

const registerUser = (req, res) => {
  const token = req.headers["authorization"];
  if (token && token.startsWith("Bearer ")) {
    const actualToken = token.split(" ")[1];

    const verify= verifyToken(actualToken);
    
    if (verify==null) {
        res.send('invalid token')
    }


    const encodedPW = Buffer.from(req.body.password).toString("base64");

    connection.query(
      "insert into user (username, password,email) values (?,?,?)",
      [req.body.username, encodedPW, req.body.email],
      (err, rows) => {
        if (err) throw err;

        res.send(rows);
      }
    );
    


  } else {
    console.log("No token found in Authorization header");
  }

    
};

const loginUser = (req, res) => {
  connection.query(
    "select password,username from user where username = ?",
    [req.body.username],
    (err, rows) => {
      if (err) throw err;
      else {
        const decodedPW = Buffer.from(rows[0].password, "base64").toString(
          "utf8"
        );

        if (decodedPW == req.body.password) {
          const payload = {
            username: rows[0].username,
          };

          const t = generateToken(payload);
          res.send({
            status: "Login Success",
            token: t,
          });
        } else res.send("incorrect password!");
      }
    }
    
  );
};


module.exports = {
  registerUser,
  loginUser,
};
