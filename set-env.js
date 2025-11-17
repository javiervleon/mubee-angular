const fs = require('fs');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

// Path to the target environment file
const targetPath = './src/environments/environment.ts';

// Template for the environment file
const envConfigFile = `export const environment = {
  production: false,
  apiToken: '${process.env.TMDB_TOKEN}',
  apiUrl: '${process.env.TMDB_API_URL}',
  imageUrl: '${process.env.TMDB_IMAGE_URL}'
};
`;

fs.writeFileSync(targetPath, envConfigFile);

console.log(`✅ Environment file generated at ${targetPath}`);
