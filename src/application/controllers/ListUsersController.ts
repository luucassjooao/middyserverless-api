import { IController } from "../types/IController";
import { IHttpRequest, IHttpResponse } from "../types/IHttp";

export class ListUserController implements IController {
  async handler(): Promise<IHttpResponse> {
    return {
      statusCode: 200,
      body: {
        user: ["List of users..."],
      },
    };
  }
}
