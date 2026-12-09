/****************************************************/
/* ELEMENTOS DE LA EXPERIENCIA */
/****************************************************/
const viewerE8 = document.getElementById("mediaViewerVecttor");
const prevBtnE8 = document.getElementById("prevBtnVecttor");
const nextBtnE8 = document.getElementById("nextBtnVecttor");
const mediaIndexE8 = document.getElementById("mediaIndexVecttor");
const totalMediaE8 = document.getElementById("totalMediaVecttor");
const loaderE8 = document.getElementById("loader-vecttor");
let currentMediaE8 = 0;
let pendingImageE8 = null;

/****************************************************/
/* DATOS DE LA EXPERIENCIA */
/****************************************************/
const experiencia_proE8 = {
  nombre: "Experiencia en Accenture",
  medios: [
    {
      type: "text",
      content:`
        <h3>Conductor de VTC oficial</h3>
        <p><b>Tipo de contrato:</b> Jornada parcial (sábados y domingos)</p>
        <p><b>Modo de trabajo:</b> Presencial</p>
        <p><b>Idioma:</b> Inglés y Español</p>
        <p><b>Horario:</b> De 10:00 a 20:00</p>
        <p><b>Empresa Global:</b> <a href="https://cabify.com/es" target="_blank">Cabify</a></p>
        <p><b>Empresa Contratante:</b> <a href="https://vecttor.es/" target="_blank">Vecttor</a></p>
        <p><b>Vehículo conducido:</b> Kia eNiro (eléctrico)</p>
        <p><b>Base del vehículo:</b> <a href="https://maps.app.goo.gl/LuX4TunaFYdJDpiD6" target="_blank">Calle Estrategia, 13, Villaverde, 28906 Getafe, Madrid, España</a></p>
      `
    },
    {
      type: "text",
      content:`
        <p><b>Funciones:</b></p>
        <p> - Recogida y traslado de pasajeros a través de la app de Cabify</p>
        <p> - Conducción responsable, eficiente, respetando la normativa vial y a través de rutas ágiles respecto al tráfico</p>
        <p> - Buena atención al cliente a través de un trato correcto, discreto y servicial</p>
        <p> - Revisión del estado del vehículo, cumpliendo los protocolos de uso profesional</p>
        <p> - Limpieza del vehículo</p>
        <p> - Repostaje de combustible o recarga eléctrica del vehículo</p>
        <p> - Reporte de averías, golpes o incidencias a Equipo de Soporte o al Jefe de Flota</p>
        <p> - Cumplimiento documental y normativo, a través de la acreditación y documentación exigida para operar el servicio VTC</p>
      `
    },
    {
      type: "text",
      content:`
        <h3>Datos de la empresa</h3>
        <p><b>Teléfono:</b> +34 669 37 05 77</p>
        <p><b>Plataforma de contacto:</b> <a href="https://vecttor.es/contacto" target="_blank">Contacta por aquí</a></p>
        <p><b>Ubicación:</b> <a href="https://maps.app.goo.gl/F6xjfabefE36uYog7" target="_blank">Calle de Manuel Tovar, 27, Fuencarral-El Pardo, 28034 Madrid, España</a></p>
      `
    }
  ]
};

/****************************************************/
/* PROCESAMIENTO DEL VIAJE */
/****************************************************/
/****************************************************/
/* RENDER DEL VISOR */
/****************************************************/
function mostrarLoaderE8() {
  loaderE8.style.display = "block";
  viewerE8.style.display = "none";
}

function ocultarLoaderE8() {
  loaderE8.style.display = "none";
}

function cargarImagenE8(url) {
  if (!url) {
    viewerE8.innerHTML = "";
    viewerE8.style.display = "none";
    ocultarLoaderE8();
    return;
  }

  mostrarLoaderE8();

  const img = new Image();
  pendingImageE8 = img;

  img.onload = () => {
    // Si mientras cargaba se solicitó otra imagen, cancelamos esta
    if (pendingImageE8 !== img) return;

    viewerE8.innerHTML = "";
    viewerE8.appendChild(img);

    viewerE8.style.display = "block";
    ocultarLoaderE8();

    pendingImageE8 = null;
  };

  img.onerror = () => {
    if (pendingImageE8 !== img) return;

    viewerE8.innerHTML = "<p>Error al cargar la imagen.</p>";
    viewerE8.style.display = "block";
    ocultarLoaderE8();

    pendingImageE8 = null;
  };

  img.src = url;
}

function renderMediaE8() {
  const media = experiencia_proE8.medios[currentMediaE8];
  viewerE8.innerHTML="";

  /******** IMAGEN ********/
  if(media.type==="image") {
    cargarImagenE8(media.src);
  }

  /******** VIDEO ********/
  else if (media.type === "video") {

    ocultarLoaderE8();

    const iframe = document.createElement("iframe");
    iframe.src = media.src;
    iframe.width = "100%";
    iframe.height = "100%";
    iframe.loading = "lazy";
    iframe.allow = "autoplay; encrypted-media";
    iframe.allowFullscreen = true;

    viewerE8.style.display = "block";
    viewerE8.appendChild(iframe);
  }

  /******** TEXTO ********/
  else if(media.type==="text") {
    const div=document.createElement("div");
    div.className="viewer-text";
    div.innerHTML=media.content;
    viewerE8.appendChild(div);
  }
  /******** CONTADOR ********/
  mediaIndexE8.value=currentMediaE8+1;
  totalMediaE8.textContent = experiencia_proE8.medios.length;
}

/****************************************************/
/* SIGUIENTE */
/****************************************************/
nextBtnE8.addEventListener("click", () => {
  currentMediaE8++;
  if(currentMediaE8 >= experiencia_proE8.medios.length) {
    currentMediaE8=0;
  }
  renderMediaE8();
});

/****************************************************/
/* ANTERIOR */
/****************************************************/
prevBtnE8.addEventListener("click",()=>{
  currentMediaE8--;
  if(currentMediaE8 < 0) {
    currentMediaE8 = experiencia_proE8.medios.length-1;
  }
  renderMediaE8();
});

/****************************************************/
/* SALTAR A PÁGINA */
/****************************************************/
mediaIndexE8.addEventListener("change", () => {
  const value=Number(mediaIndexE8.value);
  if(value>=1 && value<=experiencia_proE8.medios.length) {
    currentMediaE8=value-1;
    renderMediaE8();
  }
});

/****************************************************/
/* TECLADO */
/****************************************************/
document.addEventListener("keydown",(e)=>{
  if(e.key==="ArrowRight"){
    nextBtnE8.click();
  }
  if(e.key==="ArrowLeft"){
    prevBtnE8.click();
  }
});

/****************************************************/
/* INICIO */
/****************************************************/
renderMediaE8();