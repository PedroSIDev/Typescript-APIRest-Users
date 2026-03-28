import type { User } from "../../models/users.js";
import type { HttpResponse } from "../protocols.js";

export interface IGetUsersController {
  handle(): Promise<HttpResponse<User[]>>;
}

export interface IGetUsersRepository {
  getUsers(): Promise<User[]>;
}
