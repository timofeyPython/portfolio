import { IsString, IsInt, IsUUID } from "class-validator";

interface ISession {
  id: string;
  login: string;
  grId: string;
  info: any;
  rights?: Array<string>;
}

declare module "express-session" {
  interface SessionData {
    user: ISession;
  }
}

export class CreateUserDto {
  @IsString()
  login: string;

  @IsString()
  name: string;

  @IsString()
  password: number;

  @IsUUID()
  @IsString()
  grId: string;
}
