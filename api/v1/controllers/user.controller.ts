import { Express, Request, Response } from "express";
import User from "../../../models/user.model";
import md5 from "md5";
import { info } from "console";

export const register = async (req: Request, res: Response) => {
  try {
    const emailExist = await User.findOne({
      email: req.body.email,
      deleted: false,
    });

    if (emailExist) {
      res.json({
        code: 400,
        message: "Email Exist",
      });
    } else {
      req.body.password = md5(req.body.password);
      const user = new User(req.body);
      const data = await user.save();
      const token = data.token;
      res.json({
        code: 200,
        message: "Register Success",
        token: token,
      });
    }
  } catch (error) {
    res.json({
      code: 400,
      message: "Register Fail",
    });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const email: string = req.body.email;
    const password: string = req.body.password;

    const user = await User.findOne({
      email: email,
      deleted: false,
    });

    if (!user) {
      res.json({
        code: 400,
        message: "Wrong Email",
      });
      return;
    }
    if (md5(password) != user.password) {
      res.json({
        code: 400,
        message: "Wrong Password",
      });
      return;
    }
    const token = user.token;
    res.json({
      code: 200,
      message: "Login Success",
      token: token,
    });
  } catch (error) {
    res.json({
      code: 400,
      message: "Bug",
    });
  }
};

export const detail = async (req: Request, res: Response) => {
  try {
    // const id : string = req.params.id;

    // const user = await User.findOne({
    //   _id : id,
    //   deleted : false
    // })

    res.json({
      code :200,
      message : "Success",
      info : req["user"]
    })
  } catch (error) {
    res.json({
      code: 400,
      message: "Bug",
    });
  }
};