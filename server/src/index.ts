import dotenv from "dotenv"
dotenv.config();
import app from './app';

for (const name of ['DATABASE_URL', 'JWT_SECRET']) {
  if (!process.env[name]) {
    console.error(`Add ${name}.we are missing it.`);
    process.exit(1);
  }
}

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API running on http://localhost:${port}`));
