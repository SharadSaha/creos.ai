import { AppError } from "../../../lib/errors/app-error";

export class InvalidCredentialsError extends AppError {
  constructor() {
    super(401, "Invalid email or password.", "INVALID_CREDENTIALS");
  }
}

export class EmailAlreadyUsedError extends AppError {
  constructor() {
    super(409, "An account with this email already exists.", "EMAIL_ALREADY_USED");
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Authentication required.") {
    super(401, message, "UNAUTHORIZED");
  }
}
