// CHANGE: Added a logging utility for application-wide logging
export const logInfo = (message: string) => {
  console.info(`INFO: ${message}`);
};

export const logError = (message: string) => {
  console.error(`ERROR: ${message}`);
};

export const logDebug = (message: string) => {
  if (process.env.NODE_ENV === 'development') {
    console.debug(`DEBUG: ${message}`);
  }
};