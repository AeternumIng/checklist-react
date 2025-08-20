<<<<<<<<<<<< Instructivo para correr el programa Checklist >>>>>>>>>>>>


1- Habrá que asegurarnos de tener node.js y npm
2.-Tener git instalado
3.-Instalar DB Browser for SQLite (OPCIONAL)

Como SQLite ya viene integrado al proyecto como un archivo
checklist.db no ocupamos instalar otra DB

-------------------------------------------------------------------------

Una vez hecho todo esto ahora queda jalar el proyecto de git

>>>>>>>   git clone https://github.com/AeternumIng/checklist-react.git <<<<<<<<

Nos vamos a la carpeta backend e instalamos npm

>>>> npm install <<<<

iniciamos el servidor en la misma carpeta (backend)

>>>> node server.js <<<<

***El backend corre en http://localhost:4000***

***Se crean automáticamente las tablas inspections y checklist_items en checklist.db***

***Los logs de cada request aparecerán en la terminal gracias a morgan***

---------------------------------------------------------------------------

Una vez hecho todo esto ahora toca abrir otra terminal pero ahora en "frontend"

Volvemos a instalar las dependencias 

<<<<< npm install >>>>>

Y despues de hacer esto ahora iniciamos la aplicación con react 

<<<<<<< npm start >>>>>>>

---------------------------------------------------------------------------

PARA EL USO DE LA APLICACIÓN

- Completar los campos generales (unidad, fecha, kilometraje, proveedor, año modelo, marca, motor, serie de chasis, NS motor)

- Marcar cada ítem del checklist como B (Bueno) o M (Malo) y agregar observaciones si aplica

- Hacer clic en “Guardar Checklist”

- Los datos se guardan automáticamente en checklist.db y se reflejan en la terminal del backend

---------------------------------------------------------------------------

PASO PARA REVISAR GUARDADOS (SOLO SI SE INSTALO DB BROWSER)

1- Abrimos la aplicación DB Browser
2- File - Open Database - ruta de los registros (backend/checklist.db)

Ver los registros:

Tabla inspections → datos generales de cada checklist

Tabla checklist_items → items, estado y observaciones

---------------------------------------------------------------------------
