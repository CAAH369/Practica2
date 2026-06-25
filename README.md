# Practica 2 - Prediccion de abandono de peliculas en streaming

Este proyecto es para predecir si un usuario ve completa una pelicula
o la deja a medias, usando un arbol de decision.

## Que hace cada archivo

- seed.js -> se conecta a MongoDB con Mongoose, define el modelo de Usuario
  y guarda mis 20 registros de prueba.
- decision_tree.py -> lee esos 20 registros desde MongoDB y entrena un
  arbol de decision para predecir si el usuario vio completa la pelicula.
- requirements.txt -> librerias de Python que necesito instalar.

## Datos que use

Cada registro tiene:
- edad
- generoUsuario (M o F)
- tiempoUsoDiario (minutos que usa la app al dia)
- tipoDispositivo (Movil, TV, Laptop, Tablet)
- generoPelicula (Accion, Comedia, Drama, Terror, Romance)
- duracionPelicula (minutos)
- calificacion (1 a 5)
- vioCompleta (Si o No) <- esto es lo que quiero predecir

## Como correrlo

1. Instalar dependencias de node:
   npm install mongoose

2. Tener MongoDB corriendo (local en mongodb://localhost:27017)

3. Guardar los 20 registros en la base de datos:
   node seed.js

4. Instalar las librerias de python:
   pip install -r requirements.txt

5. Entrenar el arbol de decision:
   python decision_tree.py

   Esto genera una imagen llamada arbol_decision.png con el arbol.

## Mi razonamiento del arbol (antes de usar el algoritmo)

Antes de dejar que la computadora calculara el arbol, pense en como
yo decidiria si alguien va a ver completa una pelicula:

1. Si la calificacion que le dio es alta (4 o 5), seguramente la vio completa.
2. Si la calificacion es baja (1 o 2), seguramente la abandono.
3. Si la calificacion es media (3), entonces me fijo en el genero:
   si es uno de sus favoritos (Accion o Comedia) probablemente la termino.
4. Si no es su genero favorito, me fijo si la pelicula es muy larga
   y la esta viendo desde el celular, porque ahi es mas facil que la deje.

Despues compare esto con lo que el algoritmo de verdad calculo en
arbol_decision.png, para ver si coincidia con mi logica.
