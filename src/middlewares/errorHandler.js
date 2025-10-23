// Centralized error handling middleware
const errorHandler = (err, req, res, next) => {
  console.log("Stack: ", err.stack);
  res.status(500).json({
    status: "500",
    message: "Something went wrong",
    error: err.message,
  });

  // next()
};

export default errorHandler;
