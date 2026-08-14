const form=document.getElementById('miForm');
 
form.addEventListener('submit', function(e) {
    e.preventDefault();  //Evitar que recargue
 
    const datos = {
        nombre: document.getElementById('nombre').value,
        email: document.getElementById('correo').value,
        edad: document.getElementById('edad').value,
    };
 
    localStorage.setItem('alumno', JSON.stringify(datos));
    alert("Datos guardados");
 
});
 