import type { ErrorRequestHandler } from "express";

const handleError: ErrorRequestHandler = (err, req, res, next) => {
  const status = err.status || 500;
// console.log(status );

  if (status === 500) {
    console.error(err);
  }

  res.status(status).json({
    error: status === 500
      ? "Something is wrong."
      : "Invalid request."
  });
};

export default handleError;