import type { IGetUsersRepository } from "../../controlers/get-users/protocols.js";
import type { User } from "../../models/users.js";

export class MongoGetUsersRepository implements IGetUsersRepository {
  async getUsers(): Promise<User[]> {
    return [
      {
        firstName: "John",
        lastName: "Doe",
        email: "email@gmail.com",
        password: "123456",
      },
    ];
  }
}
