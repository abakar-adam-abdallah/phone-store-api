// import {
//   ArgumentsHost,
//   Catch,
//   ExceptionFilter,
//   HttpException,
//   HttpStatus,
// } from '@nestjs/common';
// import { Request, Response } from 'express';

// @Catch()
// export class HttpExceptionFilter implements ExceptionFilter {
//   catch(exception: unknown, host: ArgumentsHost) {
//     const ctx = host.switchToHttp();
//     const response = ctx.getResponse<Response>();
//     const request = ctx.getRequest<Request>();

//     const isHttpException = exception instanceof HttpException;

//     const status = isHttpException
//       ? exception.getStatus()
//       : HttpStatus.INTERNAL_SERVER_ERROR;

//     const exceptionResponse = isHttpException ? exception.getResponse() : null;

//     const message =
//       typeof exceptionResponse === 'string'
//         ? exceptionResponse
//         : (exceptionResponse as any)?.message || 'Internal server error';

//     response.status(status).json({
//       statusCode: status,
//       timestamp: new Date().toISOString(),
//       path: request.url,
//       method: request.method,
//       message,
//     });
//   }
// }


import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse();
    const req = ctx.getRequest();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const response =
      exception instanceof HttpException ? exception.getResponse() : null;

    res.status(status).json({
      statusCode: status,
      path: req.url,
      method: req.method,
      message:
        typeof response === 'object' && response && 'message' in response
          ? (response as any).message
          : exception?.message || 'Erreur serveur',
      timestamp: new Date().toISOString(),
    });
  }
}
