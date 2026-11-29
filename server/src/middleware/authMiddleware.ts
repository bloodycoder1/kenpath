import { Request,NextFunction, Response } from "express";
import jwt, {type JwtPayload } from "jsonwebtoken";
function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  try {
    (req as Request & {userId:string}).userId =
     (jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload).userId;
  } catch {
    res.status(401).json({ error: 'Please log in again.' });
    return;
  }
  next();
}
export default authMiddleware