import { randomUUID } from "node:crypto";
import { HttpError } from "../errors/HttpError";
import { IController } from "../types/IController";
import { IFile } from "../types/IFile";
import { IHttpRequest, IHttpResponse } from "../types/IHttp";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

interface IUploadBody {
  file: IFile;
}

export class UploadController implements IController<IUploadBody> {
  constructor(private readonly s3Client = new S3Client({})) {}

  async handler(request: IHttpRequest<IUploadBody>): Promise<IHttpResponse> {
    const file = request.body?.file;

    if (!file) {
      throw new HttpError(400, { error: "File is missing" });
    }

    const newFileName = `${randomUUID()}-${file.filename}`;

    const putObjectCommnad = new PutObjectCommand({
      Bucket: "reports-bucket-live-039",
      Key: newFileName,
      Body: file.content,
    });

    await this.s3Client.send(putObjectCommnad);
    console.log("handler end");

    return {
      statusCode: 200,
      body: {
        filename: newFileName,
      },
    };
  }
}
