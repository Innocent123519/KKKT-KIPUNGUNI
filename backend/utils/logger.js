// Logger utility
const fs = require('fs');
const path = require('path');

const logsDir = path.join(__dirname, '../logs');

// Create logs directory if it doesn't exist
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

const log = (level, message, data = null) => {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${level.toUpperCase()}: ${message}${data ? ' - ' + JSON.stringify(data) : ''}\n`;
  
  console.log(logMessage);
  
  const logFile = path.join(logsDir, `${level}.log`);
  fs.appendFileSync(logFile, logMessage);
};

const info = (message, data) => log('info', message, data);
const error = (message, data) => log('error', message, data);
const warn = (message, data) => log('warn', message, data);
const debug = (message, data) => log('debug', message, data);

module.exports = {
  info,
  error,
  warn,
  debug
};
