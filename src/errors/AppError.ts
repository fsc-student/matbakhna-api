export class AppError extends Error {
  constructor(public status: number, public code: string, message: string, public details: unknown[] = []) { super(message); }
}
export class NotFoundError extends AppError { constructor(m: string) { super(404, "NOT_FOUND", m); } }
export class UnauthorizedError extends AppError { constructor(m: string) { super(401, "UNAUTHORIZED", m); } }
export class ConflictError extends AppError { constructor(m: string) { super(409, "CONFLICT", m); } }
