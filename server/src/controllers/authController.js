import { log } from "console";
import * as service from "../services/authService.js";

export const register = async (req, res, next) => {
  try {
    const result = await service.register(req.body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};




export const login = async (req, res, next) => {
  try {
    const body = req.body;
    const ipAddress = req.ip;
    const userAgent = req.headers['user-agent'];
    const result = await service.login({ body, ipAddress, userAgent });
    console.log('result', result);
    res.cookie("refreshToken", result.refreshToken, {
      httpOnly: false,
      secure: false,
      sameSite: "strict",
      maxAge: 15 * 24 * 60 * 60 * 1000
    });
    res.status(200).json({
      accessToken: result.accessToken,
      user: result.user,
    });

  } catch (err) {
    next(err);
  }
};

