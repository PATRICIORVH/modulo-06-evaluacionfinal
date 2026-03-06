// registrar mascota
async function registrarMascota(){

const nombre = document.getElementById("nombre").value;
const rut = document.getElementById("rut").value;

try{

await axios.post("/mascotas",{
nombre:nombre,
rut:rut
});

alert("Mascota registrada");

}catch(error){

alert("Error al registrar mascota");

}

}

// ver mascotas
async function verMascotas(){

try{

const res = await axios.get("/mascotas");

const mascotas = res.data;

const lista = document.getElementById("lista");

lista.innerHTML = "";

mascotas.forEach(m => {

const item = document.createElement("li");

item.innerText = m.nombre + " - " + m.rut;

lista.appendChild(item);

});

}catch(error){

alert("Error al obtener mascotas");

}

}