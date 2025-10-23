import middy from "@middy/core";
import httpJsonBodyParser from "@middy/http-json-body-parser";
import httpResponseSerializer from "@middy/http-response-serializer";
import httpMultiPartBodyParser from "@middy/http-multipart-body-parser";
import { errorHandler } from "./middlewares/errorHandler";
import { MyMiddyHandler } from "../../application/types/IHttp";
import { IController } from "../../application/types/IController";

export function makeHandler(
  controller: IController<any>
): MyMiddyHandler<any, any> {
  return middy()
    .use(httpMultiPartBodyParser({ disableContentTypeError: true }))
    .use(httpJsonBodyParser({ disableContentTypeError: true }))
    .use(errorHandler())
    .use(
      httpResponseSerializer({
        defaultContentType: "application/json",
        serializers: [
          {
            regex: /^application\/(.+\+)?json($|;.+)/,
            serializer: ({ body }) => JSON.stringify(body),
          },
        ],
      })
    )
    .handler(async (event) => {
      return controller.handler({
        body: event.body,
        headers: event.headers,
        params: event.pathParameters,
      });
    });
}
