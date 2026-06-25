// Practica 2 - Conexion a MongoDB con Mongoose
// Aqui me conecto a la base de datos, defino el modelo
// y guardo mis 20 registros de prueba

const mongoose = require('mongoose');

// Me conecto a mi base de datos local
// (si usas Atlas, aqui pegas tu cadena de conexion)
mongoose.connect('mongodb://localhost:27017/streaming_practica2')
  .then(() => console.log('Conectado a MongoDB'))
  .catch((error) => console.log('Error al conectar:', error));

// Defino como va a ser cada documento (esquema)
const usuarioSchema = new mongoose.Schema({
  edad: Number,
  generoUsuario: String,
  tiempoUsoDiario: Number,
  tipoDispositivo: String,
  generoPelicula: String,
  duracionPelicula: Number,
  calificacion: Number,
  vioCompleta: String
});

// Creo el modelo a partir del esquema
const Usuario = mongoose.model('Usuario', usuarioSchema);

// Mis 20 registros
const usuarios = [
  { edad: 25, generoUsuario: 'M', tiempoUsoDiario: 120, tipoDispositivo: 'TV', generoPelicula: 'Acción', duracionPelicula: 130, calificacion: 5, vioCompleta: 'Sí' },
  { edad: 19, generoUsuario: 'F', tiempoUsoDiario: 40, tipoDispositivo: 'Móvil', generoPelicula: 'Terror', duracionPelicula: 150, calificacion: 2, vioCompleta: 'No' },
  { edad: 34, generoUsuario: 'M', tiempoUsoDiario: 200, tipoDispositivo: 'Laptop', generoPelicula: 'Drama', duracionPelicula: 160, calificacion: 4, vioCompleta: 'Sí' },
  { edad: 22, generoUsuario: 'F', tiempoUsoDiario: 60, tipoDispositivo: 'Tablet', generoPelicula: 'Romance', duracionPelicula: 110, calificacion: 3, vioCompleta: 'Sí' },
  { edad: 45, generoUsuario: 'M', tiempoUsoDiario: 30, tipoDispositivo: 'Móvil', generoPelicula: 'Terror', duracionPelicula: 170, calificacion: 1, vioCompleta: 'No' },
  { edad: 28, generoUsuario: 'F', tiempoUsoDiario: 150, tipoDispositivo: 'TV', generoPelicula: 'Comedia', duracionPelicula: 95, calificacion: 5, vioCompleta: 'Sí' },
  { edad: 31, generoUsuario: 'M', tiempoUsoDiario: 90, tipoDispositivo: 'Laptop', generoPelicula: 'Acción', duracionPelicula: 140, calificacion: 4, vioCompleta: 'Sí' },
  { edad: 17, generoUsuario: 'F', tiempoUsoDiario: 25, tipoDispositivo: 'Móvil', generoPelicula: 'Drama', duracionPelicula: 180, calificacion: 2, vioCompleta: 'No' },
  { edad: 39, generoUsuario: 'M', tiempoUsoDiario: 180, tipoDispositivo: 'TV', generoPelicula: 'Comedia', duracionPelicula: 100, calificacion: 5, vioCompleta: 'Sí' },
  { edad: 24, generoUsuario: 'F', tiempoUsoDiario: 55, tipoDispositivo: 'Tablet', generoPelicula: 'Terror', duracionPelicula: 160, calificacion: 2, vioCompleta: 'No' },
  { edad: 50, generoUsuario: 'M', tiempoUsoDiario: 210, tipoDispositivo: 'Laptop', generoPelicula: 'Drama', duracionPelicula: 150, calificacion: 4, vioCompleta: 'Sí' },
  { edad: 21, generoUsuario: 'F', tiempoUsoDiario: 35, tipoDispositivo: 'Móvil', generoPelicula: 'Romance', duracionPelicula: 120, calificacion: 3, vioCompleta: 'Sí' },
  { edad: 29, generoUsuario: 'M', tiempoUsoDiario: 45, tipoDispositivo: 'Móvil', generoPelicula: 'Terror', duracionPelicula: 175, calificacion: 1, vioCompleta: 'No' },
  { edad: 33, generoUsuario: 'F', tiempoUsoDiario: 160, tipoDispositivo: 'TV', generoPelicula: 'Acción', duracionPelicula: 135, calificacion: 5, vioCompleta: 'Sí' },
  { edad: 42, generoUsuario: 'M', tiempoUsoDiario: 70, tipoDispositivo: 'Laptop', generoPelicula: 'Comedia', duracionPelicula: 90, calificacion: 4, vioCompleta: 'Sí' },
  { edad: 18, generoUsuario: 'F', tiempoUsoDiario: 20, tipoDispositivo: 'Móvil', generoPelicula: 'Drama', duracionPelicula: 185, calificacion: 2, vioCompleta: 'No' },
  { edad: 27, generoUsuario: 'M', tiempoUsoDiario: 130, tipoDispositivo: 'TV', generoPelicula: 'Acción', duracionPelicula: 125, calificacion: 5, vioCompleta: 'Sí' },
  { edad: 36, generoUsuario: 'F', tiempoUsoDiario: 50, tipoDispositivo: 'Tablet', generoPelicula: 'Terror', duracionPelicula: 165, calificacion: 2, vioCompleta: 'No' },
  { edad: 23, generoUsuario: 'M', tiempoUsoDiario: 100, tipoDispositivo: 'Laptop', generoPelicula: 'Comedia', duracionPelicula: 105, calificacion: 4, vioCompleta: 'Sí' },
  { edad: 48, generoUsuario: 'F', tiempoUsoDiario: 30, tipoDispositivo: 'Móvil', generoPelicula: 'Drama', duracionPelicula: 190, calificacion: 1, vioCompleta: 'No' }
];

// Funcion que borra lo que haya antes y guarda los 20 usuarios nuevos
async function guardarUsuarios() {
  try {
    await Usuario.deleteMany({});
    await Usuario.insertMany(usuarios);
    console.log('Se guardaron los 20 usuarios correctamente');
  } catch (error) {
    console.log('Hubo un error al guardar:', error);
  }
  mongoose.connection.close();
}

guardarUsuarios();
