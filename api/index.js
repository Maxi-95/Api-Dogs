//                       _oo0oo_
//                      o8888888o
//                      88" . "88
//                      (| -_- |)
//                      0\  =  /0
//                    ___/`---'\___
//                  .' \\|     |// '.
//                 / \\|||  :  |||// \
//                / _||||| -:- |||||- \
//               |   | \\\  -  /// |   |
//               | \_|  ''\---/''  |_/ |
//               \  .-\__  '-'  ___/-. /
//             ___'. .'  /--.--\  `. .'___
//          ."" '<  `.___\_<|>_/___.' >' "".
//         | | :  `- \`.;`\ _ /`;.`/ - ` : | |
//         \  \ `_.   \_ __\ /__ _/   .-` /  /
//     =====`-.____`.___ \_____/___.-`___.-'=====
//                       `=---='
//     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
// const server = require("./src/app.js");
// const { conn } = require("./src/db.js");

// // Syncing all the models at once.
// conn.sync({ force: false }).then(() => {
//   server.listen(3001, () => {
//     console.log("%s listening at 3001"); // eslint-disable-line no-console
//   });
// });
// index.js
const server = require("./src/app.js"); // Importa la aplicación Express
const connectDB = require("./src/bd.js"); // Importa la función de conexión a la BD
//const { syncDogsFromAPI } = require("./services/syncService.js"); // Ruta corregida

connectDB()
  .then(() => {
    console.log("Conexión a MongoDB exitosa.");
    // Sincroniza la base de datos con los datos de la API
    // syncDogsFromAPI();

    server.listen(3001, () => {
      console.log("El servidor está escuchando en el puerto 3001");
    });
  })
  .catch((err) => {
    console.error("Error al iniciar la aplicación:", err);
  });
