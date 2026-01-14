import { ApplicationError, ApplicationErrorProps } from '@/shared/errors/application-error';

export interface ValidationErrorDescription {
  code: string;
  message: string;
  field: string;
}

export interface ValidationErrorProps<T> extends ApplicationErrorProps<T> {
  errors: ValidationErrorDescription[];
}

export class ValidationError<T> extends ApplicationError<T> {
  readonly errors: ValidationErrorDescription[];

  constructor(props: ValidationErrorProps<T>) {
    super(props);
    this.errors = props.errors;
  }

  toHttpResponse(): ValidationErrorProps<T> {
    return {
      message: this.message,
      code: this.code,
      type: this.type,
      errors: this.errors,
    };
  }
}
