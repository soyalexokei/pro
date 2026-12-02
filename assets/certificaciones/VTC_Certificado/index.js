/****************************************************/
/* ELEMENTOS DEL VOLUNTARIADO */
/****************************************************/
const viewerC14 = document.getElementById("mediaViewerVTC");
const prevBtnC14 = document.getElementById("prevBtnVTC");
const nextBtnC14 = document.getElementById("nextBtnVTC");
const mediaIndexC14 = document.getElementById("mediaIndexVTC");
const totalMediaC14 = document.getElementById("totalMediaVTC");
const loaderC14 = document.getElementById("loader-VTC");
let currentMediaC14 = 0;
let pendingImageC14 = null;

/****************************************************/
/* DATOS DEL VOLUNTARIADO */
/****************************************************/
const certificadoC14 = {
  nombre: "Certificado: Soft Skills",
  medios: [
    {
      type: "text",
      content:`
        <h3>Certificación VTC</h3>
        <p><b>Formado en:</b> <a href="https://autoescuelagala.com/" target="_blank">Autoescuela Gala</a></p>
        <p><b>Certificado oficial expedido por:</b> <a href="https://www.comunidad.madrid/" target="_blank">Comunidad de Madrid</a></p>
        <p><b>Modo del curso:</b> Remoto</p>
        <p><b>Modo del examen oficial:</b> Presencial</p>
        <p><b>Título de la formación:</b> <i class="fa fa-globe"></i><a href="certificado_formacion.pdf" target="_blank">Ver online</a><i class="fa fa-globe"></i></p>
        <p><b>Certificado de Apto:</b> <i class="fa fa-globe"></i><a href="certificado_apto.pdf" target="_blank">Ver online</a><i class="fa fa-globe"></i></p>
        <p><b>Expedición del permiso oficial VTC:</b> <i class="fa fa-globe"></i><a href="expedicion.pdf" target="_blank">Ver online</a><i class="fa fa-globe"></i></p>
        <p><b>Permiso oficial VTC:</b> <i class="fa fa-globe"></i><a href="permiso.pdf" target="_blank">Ver online</a><i class="fa fa-globe"></i></p>
      `
    },
    {
      type: "text",
      content:`
        <h3>Examen Oficial VTC de la Comunidad de Madrid</h3>
        <p><b>Lugar:</b> <a href="https://maps.app.goo.gl/apDRUg8SQhydbjkv8" target="_blank">Sede del Metro de Madrid - Avenida de Asturias, 4, Tetuán, 28029 Madrid</a></p>
        <p><b>Día:</b> 01/12/2026</p>
        <p><b>Hora:</b> 15:30</p>
        <p><b>Instrucciones:</b></p>
        <ul>
          <li>NO SE DISPONE DE APARCAMIENTO, se recomienda acudir en transporte público</li>
          <li>Llegue con tiempo suficiente al lugar de la prueba, una vez comience no se podrá acceder a la sala en la que se desarrolle</li>
          <li>Los aspirantes no podrán acceder al edificio hasta que comience el llamamiento</li>
          <li>Debe acreditar su identidad, mediante un documento de identidad válido en el que conste fotografía del aspirante</li>
          <li>La duración es de 60 minutos</li>
          <li>Debe acudir con un lapicero y goma de borrar</li>
          <li>No se podrá hacer uso de ningún dispositivo electrónico durante la prueba, cualquier uso o la mera disponibilidad del mismo activado durante la prueba será motivo de declaración de no apto en la misma</li>
          <li>Si necesita un justificante solicítelo antes del inicio de la misma para poder obtenerlo en el momento</li>
          <li>El resultado de su prueba le será notificado por esta misma vía una vez sea corregida su prueba</li>
        </ul>
        <p><b>Total de preguntas:</b> 60</p>
        <p><b>Número de módulos:</b> 4</p>
        <ul>
          <li>Módulo I: CONOCIMIENTOS DE LENGUA CASTELLANA</li>
          <li>Módulo II: CONOCIMIENTO DEL MEDIO FÍSICO</li>
          <li>Módulo III: CONOCIMIENTOS DE ACCESIBILIDAD, SERVICIO PÚBLICO Y PRIMEROS AUXILIOS</li>
          <li>Módulo IV: CONOCIMIENTO DEL MARCO JURÍDICO</li>
        </ul>
      `
    },
    {
      type: "text",
      content:`
        <h3>Visualización del Examen Oficial VTC de la Comunidad de Madrid</h3>
        <h5>Módulo I: CONOCIMIENTOS DE LENGUA CASTELLANA</h5>
        <p><b>Pregunta 1. Elija la respuesta que sea correcta, entre las siguientes:</b></p>
        <ul>
          <li>A. Ella vive delante Madrid desde hace cinco años, muy feliz</li>
          <li>B. Ella vive con Madrid desde hace cinco años, muy feliz</li>
          <li>C. Ella vive junto Madrid desde hace cinco años, muy feliz</li>
          <li>D. ✓ Ella vive en Madrid desde hace cinco años, muy feliz</li>
        </ul>
        <p><b>Pregunta 2. Elija la respuesta correcta respecto a esta afirmación: «Más vale tarde que nunca»:</b></p>
        <ul>
          <li>A. ✓ Es mejor hacer algo tarde que no hacerlo en absoluto</li>
          <li>B. Es mejor no hacer nada nunca</li>
          <li>C. Es mejor llegar temprano siempre</li>
          <li>D. Es mejor no llegar nunca</li>
        </ul>
        <p><b>Pregunta 3. La avenida por ___ circulamos es la más rápida:</b></p>
        <ul>
          <li>A. donde que</li>
          <li>B. la cual que</li>
          <li>C. que la</li>
          <li>D. ✓ la que</li>
        </ul>
        <p><b>Pregunta 4. ___ es a playa como arena es a...:</b></p>
        <ul>
          <li>A. Sol – Otoño</li>
          <li>B. Paraguas – Calor</li>
          <li>C. Castillo – Juguete</li>
          <li>D. ✓ Mar – Ola</li>
        </ul>
        <p><b>Pregunta 5. Antes de que el cliente ___, asegúrese de que la puerta esté abierta:</b></p>
        <ul>
          <li>A. ✓ suba</li>
          <li>B. subiera</li>
          <li>C. subiendo</li>
          <li>D. subió</li>
        </ul>
        <p><b>Pregunta 6. El alcalde anunció la ampliación de la red de transporte público para incluir zonas rurales, lo que facilitaría el acceso de sus habitantes a hospitales y centros educativos. ¿Qué objetivo tiene la ampliación?:</b></p>
        <ul>
          <li>A. Aumentar la velocidad de los trenes</li>
          <li>B. Prohibir el uso de coches</li>
          <li>C. Reducir el precio del transporte</li>
          <li>D. ✓ Facilitar el acceso a servicios</li>
        </ul>
        <p><b>Pregunta 7. Me gustaría que usted ___ a su destino sin contratiempos:</b></p>
        <ul>
          <li>A. llego</li>
          <li>B. llegará</li>
          <li>C. llegando</li>
          <li>D. ✓ llegara</li>
        </ul>
        <p><b>Pregunta 8. Aunque el sistema mostraba que el viaje ___ finalizado, aún seguíamos en ruta:</b></p>
        <ul>
          <li>A. ✓ había</li>
          <li>B. habrá</li>
          <li>C. habría</li>
          <li>D. haya</li>
        </ul>
        <p><b>Pregunta 9. En una charla sobre cambio climático, la ponente mostró cómo el deshielo en los polos afecta al nivel del mar y a comunidades costeras. Propuso acciones como reducir emisiones y promover energías renovables. ¿Qué consecuencias mencionó el deshielo?:</b></p>
        <ul>
          <li>A. Creación de nuevas playas</li>
          <li>B. Disminución de lluvias</li>
          <li>C. ✓ Aumento del nivel del mar</li>
          <li>D. Mejora de la pesca</li>
        </ul>
        <p><b>Pregunta 10. La palabra «adjunto» significa:</b></p>
        <ul>
          <li>A. Que se sustituye</li>
          <li>B. Que se quita</li>
          <li>C. ✓ Que se envía junto a algo</li>
          <li>D. Que se esconde</li>
        </ul>
        <p><b>Pregunta 11. En «Se ha habilitado un acceso provisional», «provisional» significa:</b></p>
        <ul>
          <li>A. Permanente</li>
          <li>B. Oficial</li>
          <li>C. Obligatorio</li>
          <li>D. ✓ Temporal</li>
        </ul>
        <p><b>Pregunta 12. Seleccione el antónimo más adecuado de «preterir»:</b></p>
        <ul>
          <li>A. Descartar</li>
          <li>B. Eludir</li>
          <li>C. ✓ Preferir</li>
          <li>D. Anteponer</li>
        </ul>
      `
    },
    {
      type: "text",
      content: `
        <h5>Módulo II: CONOCIMIENTO DEL MEDIO FÍSICO</h5>
        <p><b>Pregunta 13. Ver un vehículo con una etiqueta de color azul que pone «cero emisiones», significa que:</b></p>
        <ul>
          <li>A. Se trata de un vehículo diésel</li>
          <li>B. Se trata de un vehículo de gasolina</li>
          <li>C. Se trata de un vehículo antiguo</li>
          <li>D. ✓ Se trata de un vehículo eficiente</li>
        </ul>

        <p><b>Pregunta 14. ¿En qué municipio se localiza el Hospital Universitario de Parla?</b></p>
        <ul>
          <li>A. En el municipio de Fuenlabrada</li>
          <li>B. ✓ En el municipio de Parla</li>
          <li>C. En el municipio de Getafe</li>
          <li>D. En el municipio de Pinto</li>
        </ul>

        <p><b>Pregunta 15. ¿Cómo contribuyen las Zonas de Bajas Emisiones (ZBE) a la calidad del aire?</b></p>
        <ul>
          <li>A. ✓ Reduciendo las emisiones de gases contaminantes</li>
          <li>B. Aumentando la contaminación del aire</li>
          <li>C. Promoviendo el uso de combustibles fósiles</li>
          <li>D. Incrementando la construcción de autopistas</li>
        </ul>

        <p><b>Pregunta 16. ¿Qué tipo de vehículos deben utilizar los servicios de transporte público en Zonas de Bajas Emisiones (ZBE)?</b></p>
        <ul>
          <li>A. Vehículos a gasolina</li>
          <li>B. Motos de gran cilindrada</li>
          <li>C. ✓ Vehículos eléctricos o de bajas emisiones</li>
          <li>D. Automóviles deportivos</li>
        </ul>

        <p><b>Pregunta 17. ¿Cómo contribuyen las Zonas de Bajas Emisiones (ZBE) a la movilidad urbana sostenible?</b></p>
        <ul>
          <li>A. ✓ Fomentando el uso de transporte público y modos de transporte no motorizados</li>
          <li>B. Aumentando las tarifas de transporte</li>
          <li>C. Incrementando el uso de vehículos diésel</li>
          <li>D. Reduciendo las rutas de transporte público</li>
        </ul>

        <p><b>Pregunta 18. ¿En qué lugar de la Comunidad de Madrid se encuentra el famoso Monasterio y Sitio de El Escorial, también Patrimonio de la Humanidad?</b></p>
        <ul>
          <li>A. En Chinchón</li>
          <li>B. ✓ En San Lorenzo de El Escorial</li>
          <li>C. En Aranjuez</li>
          <li>D. En Alcalá de Henares</li>
        </ul>

        <p><b>Pregunta 19. ¿Cuál de estas vías conecta la Puerta del Sol con la Plaza de Cibeles?</b></p>
        <ul>
          <li>A. Gran Vía</li>
          <li>B. Paseo del Prado</li>
          <li>C. Calle de Sevilla</li>
          <li>D. ✓ Calle Alcalá</li>
        </ul>

        <p><b>Pregunta 20. ¿En qué calle se encuentra el Teatro de la Zarzuela, un edificio histórico dedicado a este género musical español?</b></p>
        <ul>
          <li>A. En la Calle de Alcalá</li>
          <li>B. ✓ En la calle de Jovellanos</li>
          <li>C. En la Calle de la Cruz</li>
          <li>D. En la Calle de Cedaceros</li>
        </ul>

        <p><b>Pregunta 21. ¿Qué famoso café histórico, punto de encuentro de intelectuales, se encuentra en la Carrera de San Jerónimo, cerca de la Puerta del Sol?</b></p>
        <ul>
          <li>A. El Café El Espejo</li>
          <li>B. El Café Gijón</li>
          <li>C. El Café Comercial</li>
          <li>D. El Café Central</li>
        </ul>
        <p><i>Observación: ninguna de las opciones parece coincidir con la ubicación indicada en el enunciado.</i></p>

        <p><b>Pregunta 22. ¿Qué lugar madrileño es conocido por su icónico cartel de neón Tío Pepe?</b></p>
        <ul>
          <li>A. Plaza España</li>
          <li>B. Edificio Telefónica</li>
          <li>C. Casa de la Panadería</li>
          <li>D. ✓ Puerta del Sol</li>
        </ul>

        <p><b>Pregunta 23. ¿Cuál es el hotel de lujo más antiguo y emblemático de Madrid, ubicado junto al Paseo del Prado?</b></p>
        <ul>
          <li>A. El Hotel Riu Plaza España</li>
          <li>B. The Westin Palace</li>
          <li>C. ✓ Mandarin Oriental Ritz</li>
          <li>D. El Hotel Urban</li>
        </ul>

        <p><b>Pregunta 24. ¿Qué es importante hacer si el GPS recalcula la ruta mientras conduces?</b></p>
        <ul>
          <li>A. Detener el vehículo tan pronto se pueda</li>
          <li>B. ✓ Seguir conduciendo con atención y escuchar las instrucciones</li>
          <li>C. Apagar el teléfono</li>
          <li>D. Seguir conduciendo sin escuchar las indicaciones</li>
        </ul>

        <p><b>Pregunta 25. ¿Qué famoso convento, fundado por Juana de Austria en el siglo XVI, se encuentra en la Plaza de las Descalzas?</b></p>
        <ul>
          <li>A. ✓ El Monasterio de las Descalzas Reales</li>
          <li>B. El Convento de San Plácido</li>
          <li>C. El Convento de las Carboneras</li>
          <li>D. El Monasterio de la Encarnación</li>
        </ul>

        <p><b>Pregunta 26. ¿Qué municipio limita directamente con Coslada hacia el este?</b></p>
        <ul>
          <li>A. ✓ San Fernando de Henares</li>
          <li>B. Barajas</li>
          <li>C. Torrejón de Ardoz</li>
          <li>D. Rivas-Vaciamadrid</li>
        </ul>

        <p><b>Pregunta 27. ¿Qué vehículos llevarán la etiqueta medioambiental denominada ECO?</b></p>
        <ul>
          <li>A. Tendrán derecho a esta etiqueta turismos y furgonetas ligeras de gasolina matriculadas a partir de enero de 2006 y diésel a partir de septiembre de 2015</li>
          <li>B. Tendrán derecho a esta etiqueta turismos y furgonetas ligeras de gasolina matriculadas desde el 1 de enero de 2001 y diésel a partir de 2006</li>
          <li>C. Tendrán derecho a esta etiqueta eléctricos de batería (BEV), eléctricos de autonomía extendida (REEV), eléctricos híbridos enchufables (PHEV) con una autonomía de 40 km o vehículos de pila de combustible</li>
          <li>D. ✓ Tendrán derecho a esta etiqueta eléctricos enchufables con autonomía inferior a 40 km, híbridos no enchufables (HEV), vehículos propulsados por gas natural comprimido (GNC), gas natural licuado (GNL) o gas licuado del petróleo (GLP). Deben cumplir los criterios de la etiqueta C</li>
        </ul>

        <p><b>Pregunta 28. El Puente de Arganzuela une peatonalmente, prácticamente, las calles de:</b></p>
        <ul>
          <li>A. ✓ Paseo de Yeserías y la Calle de Antonio López</li>
          <li>B. Paseo de Yeserías y la Calle de Arenal</li>
          <li>C. La Calle de Antonio López y la Calle del General Ricardos</li>
          <li>D. La Calle Mayor y la Calle del Arenal</li>
        </ul>

        <p><b>Pregunta 29. ¿Cuál es la plaza más antigua de Madrid, famosa por sus soportales y la estatua ecuestre de Felipe III en el centro?</b></p>
        <ul>
          <li>A. La Puerta del Sol</li>
          <li>B. La Plaza de Cibeles</li>
          <li>C. La Plaza de España</li>
          <li>D. ✓ La Plaza Mayor</li>
        </ul>

        <p><b>Pregunta 30. Los efectos nocivos de los contaminantes de la atmósfera, ¿sólo los notan los seres vivos?</b></p>
        <ul>
          <li>A. Sí, quedando excluidos los materiales y la vegetación</li>
          <li>B. Sí, sólo a los seres vivos por lo que no influye, por ejemplo, en los materiales</li>
          <li>C. ✓ No, también afecta a los materiales y a los ecosistemas</li>
          <li>D. Sí, los notan pero no afecta a la salud de los seres vivos</li>
        </ul>
      `
    },
    {
      type: "text",
      content: `
        <h5>Módulo III: CONOCIMIENTOS DE ACCESIBILIDAD, SERVICIO PÚBLICO Y PRIMEROS AUXILIOS</h5>
        <p><b>Pregunta 31. ¿Qué debe hacer un conductor para manejar adecuadamente una queja del cliente?</b></p>
        <ul>
          <li>A. Ignorar la queja</li>
          <li>B. Culpar al cliente</li>
          <li>C. Desviar la responsabilidad a otro</li>
          <li>D. ✓ Escuchar con atención y ofrecer una solución</li>
        </ul>

        <p><b>Pregunta 32. ¿Qué se recomienda para prevenir caídas durante el viaje?</b></p>
        <ul>
          <li>A. Proporcionar almohadas adicionales</li>
          <li>B. Ofrecer mantas</li>
          <li>C. ✓ Asegurar que el pasajero esté correctamente sujeto con cinturones de seguridad</li>
          <li>D. Instalar sistemas de entretenimiento</li>
        </ul>

        <p><b>Pregunta 33. ¿Qué se recomienda hacer al comunicar información importante a una persona con discapacidad visual?</b></p>
        <ul>
          <li>A. Hablar rápidamente para no perder tiempo</li>
          <li>B. Utilizar gestos y señales</li>
          <li>C. ✓ Utilizar un lenguaje claro y directo, y confirmar que la información ha sido comprendida</li>
          <li>D. Proporcionar la información por escrito únicamente</li>
        </ul>

        <p><b>Pregunta 34. En cuanto a la posición lateral de seguridad, ¿cuál de las siguientes afirmaciones es incorrecta?</b></p>
        <ul>
          <li>A. ✓ No debemos colocar a un herido inconsciente en posición lateral de seguridad sin la presencia de un médico</li>
          <li>B. La posición lateral de seguridad ayuda a mantener la vía aérea abierta</li>
          <li>C. Debemos colocar a un herido inconsciente que respira en posición lateral de seguridad</li>
          <li>D. La posición lateral de seguridad previene la caída de la lengua hacia atrás</li>
        </ul>

        <p><b>Pregunta 35. ¿Cuál es la primera acción a realizar ante una persona con una lesión en la cadera en un accidente de tráfico?</b></p>
        <ul>
          <li>A. ✓ Inmovilizar la cadera y llamar a los servicios de emergencia</li>
          <li>B. Mover a la persona a una silla</li>
          <li>C. Darle agua</li>
          <li>D. Aplicar hielo en la cadera</li>
        </ul>

        <p><b>Pregunta 36. ¿La accesibilidad forma parte de la calidad del servicio VTC?</b></p>
        <ul>
          <li>A. No</li>
          <li>B. ✓ Sí</li>
          <li>C. Sólo en exámenes</li>
          <li>D. No influye</li>
        </ul>

        <p><b>Pregunta 37. Si un pasajero se quema con líquido caliente dentro del VTC, ¿qué debe hacer el conductor?</b></p>
        <ul>
          <li>A. Aplicar hielo inmediatamente</li>
          <li>B. ✓ Aplicar agua fría</li>
          <li>C. Quitar y pinchar las ampollas que aparezcan</li>
          <li>D. Aplicar alguna pomada</li>
        </ul>

        <p><b>Pregunta 38. ¿Cómo debe manejar un conductor un fallo mecánico del vehículo?</b></p>
        <ul>
          <li>A. Continuar conduciendo</li>
          <li>B. ✓ Detenerse en un lugar seguro y solicitar asistencia mecánica</li>
          <li>C. Ignorar la falla</li>
          <li>D. Culpar al tráfico</li>
        </ul>

        <p><b>Pregunta 39. ¿Dónde se dan los golpes interescapulares para evitar atragantamientos?</b></p>
        <ul>
          <li>A. ✓ Entre los omóplatos (parte alta de la espalda)</li>
          <li>B. En la parte baja de la espalda</li>
          <li>C. En el pecho</li>
          <li>D. En el cuello</li>
        </ul>

        <p><b>Pregunta 40. Si un pasajero se golpea la cabeza, ¿qué debe hacer el conductor VTC?</b></p>
        <ul>
          <li>A. Ignorarlo y finalizar el recorrido</li>
          <li>B. Darle agua</li>
          <li>C. Intentar que duerma</li>
          <li>D. ✓ Vigilar su estado y llamar a emergencias</li>
        </ul>

        <p><b>Pregunta 41. En caso de atragantamiento del pasajero, el conductor VTC, ¿debe meter los dedos a ciegas en la boca del pasajero para intentar desobstruir la vía aérea?</b></p>
        <ul>
          <li>A. Sí, con rapidez</li>
          <li>B. ✓ No, porque puede introducir más dentro de la boca y garganta lo que esté obstruyendo la vía aérea</li>
          <li>C. Sólo a los niños</li>
          <li>D. No, debe utilizar algún objeto punzante</li>
        </ul>

        <p><b>Pregunta 42. ¿El conductor debe asegurarse, como fuera posible, de que la zona de bajada esté iluminada?</b></p>
        <ul>
          <li>A. No</li>
          <li>B. Sólo cuando sea de noche</li>
          <li>C. ✓ Sí</li>
          <li>D. No importa que esté iluminada o no</li>
        </ul>

        <p><b>Pregunta 43. ¿Un usuario puede viajar con bastón o muletas?</b></p>
        <ul>
          <li>A. No</li>
          <li>B. Sólo con permiso</li>
          <li>C. ✓ Sí</li>
          <li>D. Sólo uno</li>
        </ul>

        <p><b>Pregunta 44. ¿La accesibilidad mejora la sensación de autonomía al bajar del vehículo?</b></p>
        <ul>
          <li>A. Sólo a PMR</li>
          <li>B. ✓ Sí</li>
          <li>C. No</li>
          <li>D. No influye</li>
        </ul>

        <p><b>Pregunta 45. ¿Qué signo o síntoma de los que se citan a continuación indica anafilaxia?</b></p>
        <ul>
          <li>A. Picor leve</li>
          <li>B. ✓ Hinchazón de labios</li>
          <li>C. Estornudos</li>
          <li>D. Dolor muscular</li>
        </ul>

        <p><b>Pregunta 46. Si un pasajero tras un accidente, o espontáneamente, tiene sangrado nasal, ¿qué debe hacer el conductor VTC?</b></p>
        <ul>
          <li>A. Darle abundante agua</li>
          <li>B. Taponarle la nariz</li>
          <li>C. ✓ Inclinar la cabeza adelante y no taponar la nariz</li>
          <li>D. Tumbarlo boca arriba</li>
        </ul>

        <p><b>Pregunta 47. De las opciones que se indican, ¿cuál debe ser el comportamiento ante un vehículo eléctrico que está en llamas?</b></p>
        <ul>
          <li>A. ✓ Debemos alejarnos y ayudar a las personas que no puedan hacerlo a permanecer lejos del vehículo incendiado; posteriormente avisaremos al 112 indicando que es un vehículo eléctrico el que arde</li>
          <li>B. Debemos intentar apagarlo, el fuego de un vehículo eléctrico es mucho más sencillo de extinguirlo</li>
          <li>C. Debemos echar cualquier tipo de líquido sobre el vehículo eléctrico y esperar a que se apague</li>
          <li>D. Deberemos intentar apagarlo, para ello nos acercaremos bastante al vehículo con la certeza de que las baterías nunca estallan</li>
        </ul>

        <p><b>Pregunta 48. En la Comunidad de Madrid, ¿deben los perros guía o de asistencia llevar bozal dentro de un vehículo VTC?</b></p>
        <ul>
          <li>A. Sí, es obligatorio en todo momento por seguridad</li>
          <li>B. ✓ No, no es obligatorio el uso de bozal para los perros de asistencia, a menos que la normativa de transporte específica lo requiera bajo ciertas condiciones</li>
          <li>C. Sólo si el conductor lo solicita expresamente</li>
          <li>D. Sólo si el perro pertenece a una raza considerada potencialmente peligrosa (PPP)</li>
        </ul>
      `
    },
    {
      type: "text",
      content: `
        <h5>Módulo IV: CONOCIMIENTO DEL MARCO JURÍDICO</h5>
        <p><b>Pregunta 49. ¿Debe el conductor VTC conocer el Callejero de Madrid capital?</b></p>
        <ul>
          <li>A. No, el GPS es suficiente</li>
          <li>B. ✓ Sí, es parte del temario del examen</li>
          <li>C. Sólo para la zona centro</li>
          <li>D. Sólo para las autopistas</li>
        </ul>

        <p><b>Pregunta 50. ¿Qué pasa si un conductor VTC es sancionado con la retirada del permiso de conducir por puntos?</b></p>
        <ul>
          <li>A. Puede seguir conduciendo VTC con un permiso especial</li>
          <li>B. ✓ Automáticamente pierde el permiso de conductor VTC</li>
          <li>C. Sólo pierde el permiso VTC si la infracción fue grave</li>
          <li>D. No le afecta al permiso VTC</li>
        </ul>

        <p><b>Pregunta 51. ¿Cómo se puede recuperar la vigencia del permiso de conductor de vehículos de arrendamiento con conductor?</b></p>
        <ul>
          <li>A. Asistiendo a un curso de formación</li>
          <li>B. Cambiando de vehículo</li>
          <li>C. ✓ Cuando se vuelvan a cumplir los requisitos establecidos y se acredite</li>
          <li>D. Pagando una multa</li>
        </ul>

        <p><b>Pregunta 52. Para poder ejercer la profesión de conductor de vehículos de arrendamiento con conductor en la Comunidad de Madrid, se deberán cumplir (entre otras) las siguientes condiciones:</b></p>
        <ul>
          <li>A. ✓ Contar con el permiso de conducir de la clase B, con al menos dos años de antigüedad</li>
          <li>B. Desempeñar simultáneamente otros trabajos que afecten negativamente sobre la seguridad vial</li>
          <li>C. No haber sido condenado por ningún delito contemplado en el Código Penal</li>
          <li>D. Los conductores no es obligatorio que figuren en la plantilla de la empresa en situación de alta en el régimen de la Seguridad Social correspondiente</li>
        </ul>

        <p><b>Pregunta 53. ¿Qué distintivo deben llevar siempre los vehículos dedicados a la actividad de arrendamiento con conductor en la Comunidad de Madrid?</b></p>
        <ul>
          <li>A. Distintivo de taxi</li>
          <li>B. Distintivo de vehículo particular</li>
          <li>C. ✓ Distintivos previstos en el Decreto 101/2016</li>
          <li>D. Distintivo de vehículo de carga</li>
        </ul>
        <p><i>Nota: respuesta que parece pretender el examen. La referencia al Decreto 101/2016 debe comprobarse frente a la normativa vigente en la fecha de la prueba.</i></p>

        <p><b>Pregunta 54. ¿Qué deben hacer los conductores VTC en relación con la Seguridad Social?</b></p>
        <ul>
          <li>A. Estar exentos de la Seguridad Social</li>
          <li>B. No es necesario estar en la Seguridad Social</li>
          <li>C. Tener seguro privado</li>
          <li>D. ✓ Estar de alta en la Seguridad Social</li>
        </ul>

        <p><b>Pregunta 55. ¿Se permite que el conductor VTC use auriculares o cascos mientras conduce para comunicarse con la plataforma?</b></p>
        <ul>
          <li>A. ✓ No, está prohibido por el Reglamento General de Circulación</li>
          <li>B. Sí, si son manos libres</li>
          <li>C. Sólo un auricular</li>
          <li>D. Sólo si el cliente no escucha</li>
        </ul>

        <p><b>Pregunta 56. ¿A quién corresponde la inmovilización de un vehículo VTC si se detecta una infracción muy grave?</b></p>
        <ul>
          <li>A. Al cliente</li>
          <li>B. ✓ A los agentes de la autoridad encargados de la vigilancia del transporte</li>
          <li>C. Al titular de la autorización</li>
          <li>D. A la DGT</li>
        </ul>

        <p><b>Pregunta 57. ¿En qué Registro deben estar inscritos los conductores de VTC que operan en la Comunidad de Madrid?</b></p>
        <ul>
          <li>A. Registro Mercantil</li>
          <li>B. Registro de la DGT</li>
          <li>C. ✓ Registro de conductores de VTC de la Comunidad de Madrid</li>
          <li>D. Registro de Empresas de Transporte</li>
        </ul>

        <p><b>Pregunta 58. Los vehículos VTC, ¿deberán llevar hojas de reclamaciones?</b></p>
        <ul>
          <li>A. No, no es obligatorio pero sí es muy recomendable</li>
          <li>B. Sí, pero no es necesario llevar ningún cartel que anuncie su existencia</li>
          <li>C. No, solamente los vehículos de Auto Taxi</li>
          <li>D. ✓ Sí, las exigibles conforme a la normativa en vigor y también llevarán un cartel con la siguiente leyenda: «Existen hojas de reclamaciones a disposición del consumidor»</li>
        </ul>

        <p><b>Pregunta 59. La prestación de servicios mediante arrendamiento de vehículos con conductor VTC se considera:</b></p>
        <ul>
          <li>A. ✓ Transporte público discrecional de viajeros</li>
          <li>B. Transporte público regular de viajeros</li>
          <li>C. Transporte público discrecional de mercancías</li>
          <li>D. Transporte público regular de mercancías</li>
        </ul>

        <p><b>Pregunta 60. ¿Qué se entiende por captación ilegal?</b></p>
        <ul>
          <li>A. Usar una app</li>
          <li>B. ✓ Recoger clientes sin reserva previa en la vía pública</li>
          <li>C. Poner publicidad en el coche</li>
          <li>D. Usar el claxon</li>
        </ul>
      `
    },
    {
      type: "text",
      content: `
        <h5>Mis Respuestas:</h5>
        <img src="https://i.postimg.cc/5tmKCX0x/IMG-20261201-211754737-2.jpg"/>
      `
    }
  ]
};

/****************************************************/
/* PROCESAMIENTO DEL VOLUNTARIADO */
/****************************************************/
/****************************************************/
/* RENDER DEL VISOR */
/****************************************************/
function mostrarLoaderC14() {
  loaderC14.style.display = "block";
  viewerC14.style.display = "none";
}

function ocultarLoaderC14() {
  loaderC14.style.display = "none";
}

function cargarImagenC14(url) {
  if (!url) {
    viewerC14.innerHTML = "";
    viewerC14.style.display = "none";
    ocultarLoaderC14();
    return;
  }

  mostrarLoaderC14();

  const img = new Image();
  pendingImageC14 = img;

  img.onload = () => {
    // Si mientras cargaba se solicitó otra imagen, cancelamos esta
    if (pendingImageC14 !== img) return;

    viewerC14.innerHTML = "";
    viewerC14.appendChild(img);

    viewerC14.style.display = "block";
    ocultarLoaderC14();

    pendingImageC14 = null;
  };

  img.onerror = () => {
    if (pendingImageC14 !== img) return;

    viewerC14.innerHTML = "<p>Error al cargar la imagen.</p>";
    viewerC14.style.display = "block";
    ocultarLoaderC14();

    pendingImageC14 = null;
  };

  img.src = url;
}

function renderMediaC14() {
  const media = certificadoC14.medios[currentMediaC14];
  viewerC14.innerHTML="";

  /******** IMAGEN ********/
  if(media.type==="image") {
    cargarImagenC14(media.src);
  }

  /******** VIDEO ********/
  else if (media.type === "video") {

    ocultarLoaderC14();

    const iframe = document.createElement("iframe");
    iframe.src = media.src;
    iframe.width = "100%";
    iframe.height = "100%";
    iframe.loading = "lazy";
    iframe.allow = "autoplay; encrypted-media";
    iframe.allowFullscreen = true;

    viewerC14.style.display = "block";
    viewerC14.appendChild(iframe);
  }

  /******** TEXTO ********/
  else if(media.type==="text") {
    const div=document.createElement("div");
    div.className="viewer-text";
    div.innerHTML=media.content;
    viewerC14.appendChild(div);
  }
  /******** CONTADOR ********/
  mediaIndexC14.value=currentMediaC14+1;
  totalMediaC14.textContent = certificadoC14.medios.length;
}

/****************************************************/
/* SIGUIENTE */
/****************************************************/
nextBtnC14.addEventListener("click", () => {
  currentMediaC14++;
  if(currentMediaC14 >= certificadoC14.medios.length) {
    currentMediaC14=0;
  }
  renderMediaC14();
});

/****************************************************/
/* ANTERIOR */
/****************************************************/
prevBtnC14.addEventListener("click",()=>{
  currentMediaC14--;
  if(currentMediaC14 < 0) {
    currentMediaC14 = certificadoC14.medios.length-1;
  }
  renderMediaC14();
});

/****************************************************/
/* SALTAR A PÁGINA */
/****************************************************/
mediaIndexC14.addEventListener("change", () => {
  const value=Number(mediaIndexC14.value);
  if(value>=1 && value<=certificadoC14.medios.length) {
    currentMediaC14=value-1;
    renderMediaC14();
  }
});

/****************************************************/
/* TECLADO */
/****************************************************/
document.addEventListener("keydown",(e)=>{
  if(e.key==="ArrowRight"){
    nextBtnC14.click();
  }
  if(e.key==="ArrowLeft"){
    prevBtnC14.click();
  }
});

/****************************************************/
/* INICIO */
/****************************************************/
renderMediaC14();