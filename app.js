function validar(){ 

    let nombre = document.getElementById("Nombre");
    let apellido = document.getElementById("apellido");
    let direccion = document.getElementById("Direccion");
    let correo = document.getElementById("Correo");
    let telefono = document.getElementById("Telefono");

    let error = "";

    if(nombre.value == ""){
        error += "Introduce el nombre\n";
    }

    if(apellido.value == ""){
        error += "Introduce el apellido\n";
    }

    if(direccion.value == ""){
        error += "Introduce la direccion\n";
    }

    if(correo.value == ""){
        error += "Introduce el correo\n";
    }

    if(telefono.value == ""){
        error += "Introduce el telefono\n";
    }

    if(error != ""){
        alert(error);
        return false;
    }

    alert("Formulario enviado correctamente ");
    return true;
}
