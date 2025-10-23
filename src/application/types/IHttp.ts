import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
  Context,
} from "aws-lambda";

export interface IHttpRequest<TBody = Record<string, any>> {
  body: TBody;
  headers?: Record<string, string | undefined>;
  params?: Record<string, string | undefined>;
}

export interface IHttpResponse<TBody = any>
  extends Omit<APIGatewayProxyResult, "body"> {
  body?: TBody;
}

export type MyMiddyHandler<
  TRequestBody = Record<string, any>,
  TResponseBody = any
> = (
  request: IHttpRequest<TRequestBody>,
  context: Context
) => Promise<IHttpResponse<TResponseBody>>;
