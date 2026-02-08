import { ConflictException, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { User, HUserDocument } from "src/DB/models/user.model";

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<HUserDocument>,
  ) {}

  async signup(body: any) {
    const { email, firstName, lastName, password, confirmPassword } = body;

    const checkUser = await this.userModel.findOne({ email });
    if (checkUser) throw new ConflictException("User Already Exists");

    const user = await this.userModel.create({
      email,
      firstName,
      lastName,
      password,
    });

    return { message: "User Resigtered Successfully", user };
  }
}