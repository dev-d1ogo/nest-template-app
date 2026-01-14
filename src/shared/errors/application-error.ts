export interface ApplicationErrorProps<T> {
  message: string;
  code: number;
  type: T;
}

export class ApplicationError<T> extends Error {
  readonly code: number;
  readonly type: T;

  constructor(props: ApplicationErrorProps<T>) {
    super(props.message);
    this.code = props.code;
    this.type = props.type;
    this.name = this.constructor.name;
  }

  toHttpResponse(): ApplicationErrorProps<T> {
    return {
      message: this.message,
      code: this.code,
      type: this.type,
    };
  }
}
