const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv").config();
const { errorHandler } = require("./middleware/errorHandler");
const connectDb = require("./config/dbConnect");

const app = express();
const port = process.env.PORT || 5000;

// ✅ Middleware
app.use(cors());
app.use(express.json()); // parses JSON body

// ✅ Database connection
connectDb();

// ✅ Routes
app.use("/api/contacts", require("./routes/ContactRoutes"));
app.use("/api/users", require("./routes/UsersRoutes"));

// ✅ Error handler
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
