import { ListUserController } from "../../application/controllers/ListUsersController";

export function makeListUsersController() {
  return new ListUserController();
}
