// BOTONES DE AGREGAR PRODUCTOS

const botones = document.querySelectorAll(".btn-agregar");

botones.forEach((boton) => {

    boton.addEventListener("click", (e) => {

        e.stopPropagation();

        const tarjeta =
            boton.closest(".oferta-card");

        const producto =
            tarjeta.dataset.producto;

        alert("Agregado: " + producto);
    });

});
// productos mas vendidos
const productosMasVendados= documnent.querySelectorAll("producto mas vendido)");
// CARD 1 - FRUTAS
function cambiar1(){
  document.getElementById("img1").src =
  "https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=1200&auto=format&fit=crop";
}
function volver1(){
  document.getElementById("img1").src =
  "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?q=80&w=1200&auto=format&fit=crop";
}


// CARD 2 - BEBIDAS
function cambiar2(){
  document.getElementById("img2").src =
  "https://images.unsplash.com/photo-1561758033-d89a9ad46330?q=80&w=1200&auto=format&fit=crop";
}
function volver2(){
  document.getElementById("img2").src =
  "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200&auto=format&fit=crop";
}


// CARD 3 - SNACKS
function cambiar3(){
  document.getElementById("img3").src =
  "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=1200&auto=format&fit=crop";
}
function volver3(){
  document.getElementById("img3").src =
  "https://images.unsplash.com/photo-1585238342024-78d387f4a707?q=80&w=1200&auto=format&fit=crop";
}


// CARD 4 - LIMPIEZA
function cambiar4(){
  document.getElementById("img4").src =
  "https://images.unsplash.com/photo-1563453392212-326f5e854473?q=80&w=1200&auto=format&fit=crop";
}
function volver4(){
  document.getElementById("img4").src =
  "https://images.unsplash.com/photo-1583947215259-38e31be8751f?q=80&w=1200&auto=format&fit=crop";
}


// CARD 5 - PANADERÍA
function cambiar5(){
  document.getElementById("img5").src =
  "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=1200&auto=format&fit=crop";
}
function volver5(){
  document.getElementById("img5").src =
  "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop";
}


// CARD 6 - LÁCTEOS
function cambiar6(){
  document.getElementById("img6").src =
  "https://images.unsplash.com/photo-1628088062854-d1870b4553da?q=80&w=1200&auto=format&fit=crop";
}
function volver6(){
  document.getElementById("img6").src =
  "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=1200&auto=format&fit=crop";
}


// CARD 7 - VERDURAS
function cambiar7(){
  document.getElementById("img7").src =
  "https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=1200&auto=format&fit=crop";
}
function volver7(){
  document.getElementById("img7").src =
  "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1200&auto=format&fit=crop";
}


// CARD 8 - GASEOSAS
function cambiar8(){
  document.getElementById("img8").src =
  "https://images.unsplash.com/photo-1622484212850-eb596d769edc?q=80&w=1200&auto=format&fit=crop";
}
function volver8(){
  document.getElementById("img8").src =
  "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?q=80&w=1200&auto=format&fit=crop";
}

// FORMULARIO DE CONTACTO

const formulario =
    document.getElementById("contactForm");

formulario.addEventListener("submit", (e) => {

    e.preventDefault();

    alert(
        "¡Mensaje enviado! Don Víctor te responderá pronto."
    );

    formulario.reset();

});
