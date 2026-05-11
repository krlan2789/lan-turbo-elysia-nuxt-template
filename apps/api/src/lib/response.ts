/**
 * Standard API Response helpers as per Project Rules.
 */

export type ApiResponse<T = any> = {
  success: boolean;
  message: string;
  data?: T;
  errors?: any;
};

/**
 * Returns a successful response object.
 */
export const successResponse = <T>(message: string, data?: T): ApiResponse<T> => {
  return {
    success: true,
    message,
    data,
  };
};

/**
 * Returns an error response object.
 */
export const errorResponse = (message: string, errors?: any): ApiResponse => {
  return {
    success: false,
    message,
    errors,
  };
};
