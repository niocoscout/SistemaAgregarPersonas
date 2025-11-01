const personas = [ 
    new Persona('Maria', 'jimenez'),
    new Persona ('Carlos','lara')
];  

function mostrarPersonas(){
    console.log('mostrar personas....');

    texto ="";
    for(let persona of personas){

        texto += `<li>${persona.nombre} ${persona.apellido}</li>`; //recorro el arreglo y lo agrego al li
    }
    document.getElementById('personas').innerHTML = texto;
}

function agregarPersona(){
const forma = document.forms['forma'];
const nombre = forma['nombre']; //aca no va forms sino forma ya que lo usa el de arriba, saca sus nombre, apellidos y sin document
const apellido = forma['apellido']; 
if(nombre.value != '' && apellido.value ){
const persona = new Persona(nombre.value, apellido.value); // siempre que se trate de datos en html se agrega value
console.log(persona)
personas.push(persona);// push para llamar
  document.getElementById('mensaje').innerHTML = '';
mostrarPersonas()
}
else{
    document.getElementById('mensaje').innerHTML = 'No se agrego nada';
}




}

