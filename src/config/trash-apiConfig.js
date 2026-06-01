// let cachedConfig = null;

// export async function loadConfig() {
//   if (cachedConfig) {
//     return cachedConfig;
//   }

//   const response = await fetch(
//     "https://dev-dev-jsvm-backend-configurations.s3.us-west-2.amazonaws.com/d"
//   );

//   if (!response.ok) {
//     throw new Error("Failed to load backend config");
//   }

//   cachedConfig = await response.json();

//   return cachedConfig;
// }