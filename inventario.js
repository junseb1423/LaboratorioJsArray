const productos = [
    { id: 1, nombre: "Laptop Asus", precio: 800, categoria: "Tecnología", stock: 10 },
    { id: 2, nombre: "Mouse Óptico", precio: 25, categoria: "Tecnología", stock: 50 },
    { id: 3, nombre: "Monitor 24'", precio: 150, categoria: "Tecnología", stock: 0 },
    { id: 4, nombre: "Teclado Mecánico", precio: 70, categoria: "Tecnología", stock: 15 },
    { id: 5, nombre: "Silla Gamer", precio: 220, categoria: "Hogar", stock: 8 },
    { id: 6, nombre: "Escritorio L", precio: 180, categoria: "Hogar", stock: 4 },
    { id: 7, nombre: "Lámpara LED", precio: 15, categoria: "Hogar", stock: 30 },
    { id: 8, nombre: "Impresora HP", precio: 120, categoria: "Tecnología", stock: 7 },
    { id: 9, nombre: "Disco Duro 1TB", precio: 60, categoria: "Tecnología", stock: 25 },
    { id: 10, nombre: "Auriculares Bluetooth", precio: 45, categoria: "Tecnología", stock: 40 },
    { id: 11, nombre: "Licuadora Pro", precio: 85, categoria: "Cocina", stock: 12 },
    { id: 12, nombre: "Cafetera Expreso", precio: 310, categoria: "Cocina", stock: 5 },
    { id: 13, nombre: "Horno Microondas", precio: 110, categoria: "Cocina", stock: 0 },
    { id: 14, nombre: "Sartén Antiadherente", precio: 30, categoria: "Cocina", stock: 20 },
    { id: 15, nombre: "Smartphone Samsung", precio: 650, categoria: "Tecnología", stock: 14 },
    { id: 16, nombre: "Cargador Carga Rápida", precio: 18, categoria: "Tecnología", stock: 100 },
    { id: 17, nombre: "Ventilador de Torre", precio: 55, categoria: "Hogar", stock: 9 },
    { id: 18, nombre: "Cámara Web HD", precio: 40, categoria: "Tecnología", stock: 3 },
    { id: 19, nombre: "Televisor 55'", precio: 550, categoria: "Tecnología", stock: 6 },
    { id: 20, nombre: "Aspiradora Robot", precio: 280, categoria: "Hogar", stock: 11 }
];

//para .forEach()

//tradicional

productos.forEach(function(producto) {
    console.log("ID: ", producto.id , "Producto: " , producto.nombre , "---- Stock: " , producto.stock);
})

//con flecha

productos.forEach(producto => {
    console.log(`ID: ${producto.id}, Producto: ${producto.nombre}, Precio: $${producto.precio}, Stock: ${producto.stock}`);
});

/*---Reflexion---
    que pasa si asigno un .forEach() a una variable?
    No se puede asignar un .forEach() a una variable porque no devuelve ningún valor. 
    Solo ejecuta la función proporcionada para cada elemento del array.
*/

//para .map()

//tradicional

var productosFiltrados = productos.map(function(producto) {
    console.log(`PRODUCTO: ${producto.nombre} - $${producto.precio}`);
    return producto;
})

//con flecha

var productosFiltradosFlecha = productos.map(producto => `PRODUCTO: ${producto.nombre} - $${producto.precio}`)
console.log(productosFiltradosFlecha);

/*---Reflexion---
por qué en este caso SÍ es correcto usar .map y no .forEach según la
eficiencia de memoria?

porque .map() crea un nuevo array con los resultados de la función aplicada a cada elemento del array original, 
mientras que .forEach() simplemente ejecuta la función para cada elemento sin devolver un nuevo array. 
Por lo tanto, si necesitamos transformar los datos y obtener un nuevo array, .map() es más eficiente y adecuado.

*/

//para .filter()

//tradicional

var praductocat = productos.filter(function(producto) {
    console.log("Estos son los rpductos")
    return producto.categoria === "Tecnología" && producto.stock > 0;
});

//con flecha

const catDisponible = productos.filter(producto => producto.categoria === "Tecnología" && producto.stock > 0);
console.log(catDisponible);

/*---Reflexion---
    El arreglo original productos fue modificado después de esta operación?
    No, el arreglo original no fue modificado. filter() crea un nuevo array con los elementos que cumplen con la condición, 
    pero no altera el array original.
*/

//para .find()

const productoEncontrado = productos.find(producto => producto.id === 12);
console.log(productoEncontrado);

/*---Reflexion---
    Si existieran dos productos con el mismo id, ¿qué devolvería el método?
    El método find() devolvería el primer producto que cumpla con la condición especificada.
*/

//para .reduce()

const valorTotalInventario = productos.reduce((acumulador, producto) => {
    return acumulador + (producto.precio * producto.stock);}, 0); 
console.log(`Valor total del inventario: $${valorTotalInventario}`);

//para .some()

const hayProductoCaro = productos.some(producto => producto.precio > 500);
console.log(`¿Hay algún producto de más de $500?: ${hayProductoCaro}`);

/*---Reflexion---
    Cuál es la diferencia entre el valor devuelto por .some y el devuelto por .filter?
    La diferencia es que .some() devuelve un valor booleano (true o false) indicando si al menos un elemento cumple con la condición, 
    mientras que .filter() devuelve un nuevo array con todos los elementos que cumplen con la condición. 
    Por lo tanto, .some() es útil para verificar la existencia de un elemento, mientras que .filter() se utiliza para obtener una lista de elementos que cumplen con ciertos criterios.
*/