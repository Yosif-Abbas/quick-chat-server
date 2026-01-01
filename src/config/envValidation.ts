import { z } from "zod";
import "dotenv/config";

const envScheme = z.object({
  PORT: z.coerce.number().min(1000),
  ENV: z
    .union([z.literal("development"), z.literal("production")])
    .default("development"),
});

const env = envScheme.parse(process.env);

export default env;
