import { app } from "./app";
import env from "./config/envValidation";

app.listen(env.PORT, () => {
  console.log("Listening to requests on port: " + env.PORT);
});
