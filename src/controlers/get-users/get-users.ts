import type { IGetUsersController, IGetUsersRepository } from "./protocols.js";

export class GetUsersController implements IGetUsersController {
  constructor(private readonly getUsersRepository: IGetUsersRepository) {}

  async handle() {
    try {
      // Validar requisição, chamar o serviço e retornar a resposta
      const users = await this.getUsersRepository.getUsers();
      return {
        statusCode: 200,
        body: users,
      };
    } catch (error) {
      // Tratar erros e retornar resposta de erro
      return {
        statusCode: 500,
        body: { error: "An error occurred while fetching users." },
      };
    }
  }
}
