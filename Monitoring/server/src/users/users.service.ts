import { Injectable } from "@nestjs/common";
import { Users } from "./users.model";
import { InjectModel } from "@nestjs/sequelize";
import { IRAPI } from "src/lib/types/interfaces";
import { hashed } from "src/lib/utils/halperFn";

@Injectable()
export class UsersService implements IRAPI<{}> {
  constructor(
    @InjectModel(Users)
    private readonly userModel: typeof Users
  ) {}

  async findAll() {
    const result = await this.userModel.findAll();
    return result;
  }

  async findOneLogin(login: string) {
    const result = await this.userModel.findOne({
      where: { login },
    });
    return result;
  }

  async findOne(id: string) {
    const result = await this.userModel.findOne({
      where: { id },
    });
    return {
      id: result.id,
      login: result.login,
      name: result.name,
      grId: result.grId,
    };
  }

  async create({
    login,
    name,
    grId,
    password,
  }) {
    if (await this.findOneLogin(login)) {
      return {
        message: "УЗ уже есть в системе"
      }
    }
    await this.userModel.create({
      login,
      name,
      grId,
      hash_password: await hashed(password),
    })
    return {
      message: "УЗ создана"
    }
  }
}
