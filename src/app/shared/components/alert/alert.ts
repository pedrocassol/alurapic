export class Alert {
  constructor(
    public readonly alertType: AlertType,
    public readonly _message: string
  ) { }

  get message() {
    return this._message;
  }
}

export enum AlertType {
  SUCESS,
  WARNING,
  DANGER,
  INFO
}
