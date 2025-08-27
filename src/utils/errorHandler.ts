// CHANGE: Added utility for structured error handling
export class AppError extends Error {
  constructor(public message: string, public code: number) {
    super(message);
    this.name = 'AppError';
  }
}

export const handleError = (error: any) => {
  if (error instanceof AppError) {
    console.error(`Error ${error.code}: ${error.message}`);
  } else {
    console.error('An unexpected error occurred');
  }
};