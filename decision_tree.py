# Practica 2 - Arbol de decision
# Me conecto a MongoDB, leo los 20 registros y entreno un arbol
# para predecir si el usuario vio completa la pelicula o no

import pandas as pd
from pymongo import MongoClient
from sklearn.tree import DecisionTreeClassifier, plot_tree
import matplotlib.pyplot as plt

# Conexion a mi base de datos (la misma que usa el seed.js)
cliente = MongoClient('mongodb://localhost:27017/')
db = cliente['streaming_practica2']
coleccion = db['usuarios']

# Paso todos los documentos de Mongo a un DataFrame de pandas
datos = list(coleccion.find())
df = pd.DataFrame(datos)

print('Estos son mis datos:')
print(df.head())

# El arbol de decision solo entiende numeros, asi que convierto
# las columnas de texto a numeros a mano
df['generoUsuario'] = df['generoUsuario'].map({'M': 0, 'F': 1})
df['tipoDispositivo'] = df['tipoDispositivo'].map({'Móvil': 0, 'TV': 1, 'Laptop': 2, 'Tablet': 3})
df['generoPelicula'] = df['generoPelicula'].map({'Acción': 0, 'Comedia': 1, 'Drama': 2, 'Terror': 3, 'Romance': 4})

# X son las columnas que uso para predecir
# y es lo que quiero predecir (si vio completa la pelicula)
X = df[['edad', 'generoUsuario', 'tiempoUsoDiario', 'tipoDispositivo', 'generoPelicula', 'duracionPelicula', 'calificacion']]
y = df['vioCompleta']

# Creo el arbol y lo entreno con mis datos
# max_depth=4 para que no se complique demasiado con tan pocos datos
arbol = DecisionTreeClassifier(max_depth=4)
arbol.fit(X, y)

# Dibujo el arbol y lo guardo como imagen
plt.figure(figsize=(15, 8))
plot_tree(arbol, feature_names=X.columns, class_names=arbol.classes_, filled=True)
plt.savefig('arbol_decision.png')

print('Listo, se guardo la imagen arbol_decision.png')
