import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

// Pasta das receitas: MediApp/prescriptions, independente de onde o servidor é iniciado
const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const PRESCRIPTIONS_DIR = path.resolve(__dirname, "../../prescriptions");

fs.mkdirSync(PRESCRIPTIONS_DIR, { recursive: true });
