import { ErrorRequestHandler } from "express";
import { AppError } from "../utils/httpError";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof AppError) {
    res.status(err.status).json({ message: err.message, errors: err.errors });
    return;
  }
  if (err instanceof SyntaxError && "body" in err) {
    res.status(400).json({ message: "Request body is not valid JSON." });
    return;
  }
  console.error(err);
  res.status(500).json({ message: "Something went wrong. Please try again." });
};
