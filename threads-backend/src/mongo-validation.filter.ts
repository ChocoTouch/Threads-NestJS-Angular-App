import { ExceptionFilter, Catch, ArgumentsHost } from '@nestjs/common';
import { Error } from 'mongoose';
import ValidationError = Error;
import { Response } from 'express';

@Catch(ValidationError)
export class ValidationErrorFilter implements ExceptionFilter {
  catch(exception: ValidationError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    response.status(400).json({
      statusCode: 400,
      createdBy: 'ValidationErrorFilter',
      errors: exception,
    });
  }
}
