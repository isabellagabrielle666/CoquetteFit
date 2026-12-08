'use strict'; // Activa reglas más estrictas para detectar errores comunes.

// ==================== 1. PRODUCTOS DE EJEMPLO ====================
// Este arreglo funciona como catálogo temporal porque el proyecto NO tiene base de datos.
const products = [ // Abre la lista de artículos que JavaScript mostrará automáticamente.
  { id: 1, 
    name: 'Blanco glaciar', 
    category: 'sets', 
    label: 'Conjunto perfecto', 
    price: 139.90, 
    tag: 'NUEVO', 
    desc: 'Dos piezas con una vibra delicada y fuerte.', 
    image: 'imagenes/9.png' }, // Primer conjunto.
  { id: 2, 
    name: 'Lila chic', 
    category: 'polo', 
    label: 'Polo deportivo', 
    price: 59.90, tag: 'NUEVO', 
    desc: 'Polo deportivo versátil y cómodo.', 
    image: 'imagenes/7.png' }, // Primer polo.
  { id: 3, 
    name: 'Short terra', 
    category: 'bottoms', 
    label: 'Movimiento', 
    price: 89.90, tag: 'MAS VENDIDO', 
    desc: 'Short cómodo para tus carreras más retadoras.', 
    image: 'imagenes/11.png' }, // Primer pantalón.
  { id: 4, 
    name: 'Granate sueño', 
    category: 'sets', 
    label: 'Conjunto perfecto', 
    price: 129.90, 
    tag: 'NUEVO', 
    desc: 'Conjunto de dos piezas en color granate.', 
    image: 'imagenes/6.png' }, // Segundo conjunto.
  { id: 5, 
    name: 'Top romeo', 
    category: 'tops', 
    label: 'Top derportivo', 
    price: 54.90, tag: 'BÁSICO', 
    desc: 'Top básico para tu día a día.', 
    image: 'imagenes/10.png' }, // Segundo polo.
  { id: 6, 
    name: 'Legging morita', 
    category: 'bottoms', 
    label: 'Movimiento', 
    price: 89.90, tag: 'MAS VENDIDO', 
    desc: 'Legging cómodo para tus entrenamientos.', 
    image: 'imagenes/8.png' } // Primer short.
]; // Cierra el catálogo.

// ==================== 2. REFERENCIAS AL HTML ====================
const productsGrid = document.querySelector('#productsGrid'); // Busca dónde se dibujan los productos.
const filterButtons = document.querySelectorAll('.filter-btn'); // Obtiene los cuatro botones de filtros.
const cartCount = document.querySelector('#cartCount'); // Referencia al contador del carrito.
const cartItems = document.querySelector('#cartItems'); // Referencia al listado dentro del carrito.
const cartTotal = document.querySelector('#cartTotal'); // Referencia al total del carrito.
const cartDrawer = document.querySelector('#cartDrawer'); // Obtiene el panel lateral del carrito.
const cartOverlay = document.querySelector('#cartOverlay'); // Obtiene la capa oscura del fondo.
const assistantPanel = document.querySelector('#assistantPanel'); // Obtiene la ventana del asistente.
const assistantToggle = document.querySelector('#assistantToggle'); // Obtiene el botón flotante.
const assistantResult = document.querySelector('#assistantResult'); // Área donde aparecerán respuestas y formulario.
const toast = document.querySelector('#toast'); // Referencia a los avisos temporales.
let cart = []; // Conserva en memoria los artículos seleccionados durante esta visita.
let toastTimer; // Guarda el temporizador para que los avisos no se superpongan.

// ==================== 3. GENERACIÓN DE TARJETAS ====================
function renderProducts(filter = 'all') { // Muestra todos los artículos o solo una categoría.
  const visibleProducts = filter === 'all' ? products : products.filter(product => product.category === filter); // Aplica el filtro solicitado.
  productsGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card"> <!-- Tarjeta independiente de un producto. -->
      <div class="product-image"> <!-- Contenedor de imagen. -->
        <img src="${product.image}" alt="${product.name}, prenda deportiva femenina" loading="lazy"> <!-- Foto del producto. -->
        <span class="product-tag">${product.tag}</span> <!-- Etiqueta comercial. -->
      </div>
      <div class="product-detail"> <!-- Información del producto. -->
        <span class="product-category">${product.label}</span> <!-- Colección a la que pertenece. -->
        <h3>${product.name}</h3> <!-- Nombre comercial. -->
        <p class="product-desc">${product.desc}</p> <!-- Descripción corta. -->
        <div class="product-bottom"> <!-- Precio y acción de compra. -->
          <span class="product-price">S/ ${product.price.toFixed(2)}</span> <!-- Precio en soles con dos decimales. -->
          <button class="add-btn" type="button" data-add="${product.id}" aria-label="Agregar ${product.name} al carrito">+ Añadir ♡</button> <!-- Disparador para añadir. -->
        </div>
      </div>
    </article>
  `).join(''); // Convierte las tarjetas HTML en una sola cadena y las inserta.
} // Termina la función que dibuja el catálogo.

function changeFilter(filter) { // Cambia la categoría seleccionada desde botones o tarjetas.
  filterButtons.forEach(button => { // Recorre todos los filtros.
    const selected = button.dataset.filter === filter; // Comprueba qué botón corresponde al filtro.
    button.classList.toggle('active', selected); // Activa visualmente el filtro correcto.
    button.setAttribute('aria-pressed', String(selected)); // Informa el estado a tecnologías de asistencia.
  }); // Termina el recorrido.
  renderProducts(filter); // Vuelve a pintar los artículos de la categoría.
} // Termina la función de filtrado.

filterButtons.forEach(button => { // Añade comportamiento a cada botón de categoría.
  button.addEventListener('click', () => changeFilter(button.dataset.filter)); // Filtra al recibir clic.
}); // Fin del recorrido de botones.

document.querySelectorAll('[data-filter-link]').forEach(link => { // Busca las tarjetas de las tres colecciones.
  link.addEventListener('click', () => changeFilter(link.dataset.filterLink)); // Selecciona la categoría al pulsar la tarjeta.
}); // Fin del recorrido de enlaces.

// ==================== 4. CARRITO DE DEMOSTRACIÓN ====================
function updateCart() { // Actualiza contador, artículos y precio total.
  cartCount.textContent = cart.length; // Muestra cuántas unidades se añadieron.
  const total = cart.reduce((sum, product) => sum + product.price, 0); // Suma todos los precios.
  cartTotal.textContent = `S/ ${total.toFixed(2)}`; // Muestra total con formato monetario.
  if (cart.length === 0) { // Comprueba si no hay productos.
    cartItems.innerHTML = '<p class="empty-cart">Tu bolsa está vacía.</p>'; // Informa que está vacío.
    return; // Evita ejecutar la generación de filas.
  } // Termina condición de vacío.
  cartItems.innerHTML = cart.map((product, index) => `
    <div class="cart-item"> <!-- Fila correspondiente a una unidad añadida. -->
      <img src="${product.image}" alt="${product.name}"> <!-- Miniatura. -->
      <div><strong>${product.name}</strong><small>S/ ${product.price.toFixed(2)}</small></div> <!-- Nombre y precio. -->
      <button class="remove-item" type="button" data-remove="${index}" aria-label="Quitar ${product.name}">×</button> <!-- Elimina esa unidad. -->
    </div>
  `).join(''); // Inserta las filas en el carrito.
} // Fin de actualización del carrito.

function openCart() { // Abre el carrito lateral.
  cartDrawer.classList.add('open'); // Desliza el carrito a la vista.
  cartDrawer.setAttribute('aria-hidden', 'false'); // Señala que el contenido es visible.
  cartOverlay.hidden = false; // Muestra la capa oscura.
  document.body.style.overflow = 'hidden'; // Impide desplazar la página detrás.
  document.querySelector('#cartClose').focus(); // Lleva el teclado al botón de cerrar.
} // Fin de apertura.

function closeCart() { // Cierra el carrito lateral.
  cartDrawer.classList.remove('open'); // Desliza el panel fuera de pantalla.
  cartDrawer.setAttribute('aria-hidden', 'true'); // Señala que ya no está visible.
  cartOverlay.hidden = true; // Esconde la capa oscura.
  document.body.style.overflow = ''; // Recupera el desplazamiento normal.
  document.querySelector('#cartButton').focus(); // Devuelve foco a botón de carrito.
} // Fin de cierre.

function showToast(message) { // Presenta una notificación no invasiva.
  clearTimeout(toastTimer); // Cancela un aviso anterior si aún estaba activo.
  toast.textContent = message; // Coloca el texto que se mostrará.
  toast.classList.add('show'); // Activa animación de entrada.
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800); // Oculta después de 2,8 segundos.
} // Fin de la notificación.

productsGrid.addEventListener('click', event => { // Escucha clics en todo el catálogo, incluso en tarjetas creadas después.
  const button = event.target.closest('[data-add]'); // Comprueba si se pulsó un botón de añadir.
  if (!button) return; // Ignora clics en otras partes del catálogo.
  const product = products.find(item => item.id === Number(button.dataset.add)); // Localiza el producto por su identificador.
  if (!product) return; // Evita agregar un producto inexistente.
  cart.push(product); // Añade una unidad al carrito temporal.
  updateCart(); // Refresca contador y contenido.
  showToast(`${product.name} se añadió a tu bolsita ♡`); // Confirma acción al usuario.
}); // Fin del manejador de clics del catálogo.

cartItems.addEventListener('click', event => { // Escucha los botones de eliminación del carrito.
  const button = event.target.closest('[data-remove]'); // Detecta la unidad que se quiere quitar.
  if (!button) return; // No realiza nada ante otros clics.
  cart.splice(Number(button.dataset.remove), 1); // Borra exactamente esa unidad.
  updateCart(); // Actualiza el total y las filas.
}); // Fin del manejador del carrito.

document.querySelector('#cartButton').addEventListener('click', openCart); // Abre carrito con el botón de la barra.
document.querySelector('#cartClose').addEventListener('click', closeCart); // Cierra carrito con la X.
cartOverlay.addEventListener('click', closeCart); // Cierra carrito al tocar fuera.
document.querySelector('#checkoutBtn').addEventListener('click', () => { // Responde a «Finalizar pedido».
  showToast(cart.length ? 'No hay pasarela de pago.' : 'Agrega un producto a tu bolsita.'); // Explica la limitación real.
}); // Fin del clic de finalizar.

// ==================== 5. ASISTENTE VIRTUAL ====================
// Cambia este número por el WhatsApp REAL de tu tienda antes de publicar.
const WHATSAPP_NUMBER = '51943998442'; // Ejemplo: 51 (Perú) + número móvil de nueve dígitos, sin signos.
const CONTACT_EMAIL = 'coquettefit@gmail.com'; // Correo de ejemplo que debes personalizar.

function toggleAssistant(forceOpen) { // Muestra u oculta la ventana de Mía.
  const willOpen = typeof forceOpen === 'boolean' ? forceOpen : assistantPanel.hidden; // Decide el estado siguiente.
  assistantPanel.hidden = !willOpen; // Cambia la visibilidad del panel.
  assistantToggle.setAttribute('aria-expanded', String(willOpen)); // Actualiza atributo accesible.
  if (willOpen) document.querySelector('[data-help="whatsapp"]').focus(); // Enfoca primera opción al abrir.
  else assistantToggle.focus(); // Regresa al botón flotante al cerrar.
} // Fin del control del asistente.

assistantToggle.addEventListener('click', () => toggleAssistant()); // Abre o cierra el agente al pulsar el botón flotante.
document.querySelector('#assistantClose').addEventListener('click', () => toggleAssistant(false)); // Cierra desde la X.

document.querySelectorAll('[data-help]').forEach(button => { // Asigna respuesta a las tres opciones del agente.
  button.addEventListener('click', () => { // Se ejecuta cuando el cliente elige una opción.
    const option = button.dataset.help; // Obtiene el tipo de ayuda solicitado.
    if (option === 'whatsapp') { // Primera opción: comunicación por WhatsApp.
      const message = encodeURIComponent('¡Hola, CoquetteFit! Quisiera información sobre sus prendas'); // Codifica el mensaje para ponerlo en una URL.
      assistantResult.innerHTML = `<strong>¡Hablemos por WhatsApp!</strong><p>Pulsa el enlace.</p><a href="https://wa.me/${WHATSAPP_NUMBER}?text=${message}" target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a>`; // Presenta un enlace seguro que abre WhatsApp.
    } else if (option === 'contact') { // Segunda opción: información de contacto.
      assistantResult.innerHTML = `<strong>Estamos cerquita de ti ♡</strong><p>Tienda virtual · Lima, Perú<br> <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a><br> Lunes a sábado, 9:00 am. a 6:00 pm.</p><small>Datos de contacto.</small>`; // Muestra correo, ciudad y horario.
    } else if (option === 'suggestions') { // Tercera opción: formulario de sugerencias.
      assistantResult.innerHTML = `
        <strong>¡Tu opinión nos importa! </strong> <!-- Encabezado del formulario. -->
        <p>Cuéntanos qué podríamos mejorar:</p> <!-- Instrucciones al visitante. -->
        <form class="suggestion-form" id="suggestionForm"> <!-- Formulario de demostración sin servidor. -->
          <label for="suggestionName">Nombre</label> <!-- Identifica el campo. -->
          <input id="suggestionName" name="name" type="text" maxlength="60" placeholder="¿Cómo te llamas?" required> <!-- Solicita nombre. -->
          <label for="suggestionEmail">Correo</label> <!-- Identifica el correo. -->
          <input id="suggestionEmail" name="email" type="email" maxlength="100" placeholder="tucorreo@ejemplo.com" required> <!-- Verifica formato de correo. -->
          <label for="suggestionText">Tu sugerencia</label> <!-- Identifica el mensaje. -->
          <textarea id="suggestionText" name="suggestion" rows="3" minlength="10" maxlength="600" required></textarea> <!-- Solicita al menos 10 caracteres. -->
          <button type="submit">Enviar sugerencia ☼ </button> <!-- Envía el formulario solo al navegador. -->
        </form>
      `; // Inserta la estructura HTML del formulario.
    } // Fin de las condiciones.
  }); // Fin del evento click.
}); // Fin del recorrido de opciones.

assistantResult.addEventListener('submit', event => { // Captura el envío del formulario que fue creado dinámicamente.
  if (event.target.id !== 'suggestionForm') return; // Ignora formularios distintos.
  event.preventDefault(); // Evita recargar la página o enviar datos a un servidor.
  const form = event.target; // Guarda una referencia al formulario enviado.
  if (!form.reportValidity()) return; // Exige que los campos cumplan las validaciones HTML5.
  const name = form.elements.name.value.trim(); // Extrae el nombre y quita espacios exteriores.
  const suggestion = form.elements.suggestion.value.trim(); // Extrae la sugerencia limpia.
  if (name.length === 0 || suggestion.length < 10) { // Verifica valores tras quitar espacios.
    showToast('Completa tu nombre y una sugerencia de 10 caracteres o más.'); // Presenta un aviso claro.
    return; // Cancela el procesamiento.
  } // Fin de validación adicional.
  form.reset(); // Vacía el formulario para otra sugerencia.
  assistantResult.innerHTML = '<strong>¡Gracias por compartir tu idea! </strong>'; // Confirmación honesta sin backend.
}); // Fin del envío de sugerencias.

// ==================== 6. MENÚ MÓVIL Y ACCESIBILIDAD ====================
const menuToggle = document.querySelector('#menuToggle'); // Guarda el botón hamburguesa.
const mainNav = document.querySelector('#mainNav'); // Guarda el menú de navegación.
menuToggle.addEventListener('click', () => { // Cambia el estado del menú cuando se pulsa.
  const isOpen = mainNav.classList.toggle('open'); // Añade o quita la clase que lo hace visible.
  menuToggle.setAttribute('aria-expanded', String(isOpen)); // Comunica estado a lectores de pantalla.
  menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú'); // Cambia la descripción del botón.
}); // Fin de apertura/cierre móvil.

mainNav.querySelectorAll('a').forEach(link => { // Obtiene todos los enlaces del menú.
  link.addEventListener('click', () => { // Al navegar a una sección...
    mainNav.classList.remove('open'); // ...cierra el menú móvil.
    menuToggle.setAttribute('aria-expanded', 'false'); // ...sincroniza atributo accesible.
  }); // Fin del clic del enlace.
}); // Fin de recorrido.

document.addEventListener('keydown', event => { // Permite cerrar capas con la tecla Escape.
  if (event.key === 'Escape') { // Comprueba la tecla presionada.
    if (cartDrawer.classList.contains('open')) closeCart(); // Cierra carrito si está abierto.
    else if (!assistantPanel.hidden) toggleAssistant(false); // O cierra el agente si está visible.
  } // Termina condición.
}); // Fin del control de teclado.

// ==================== 7. INICIALIZACIÓN ====================
document.querySelector('#year').textContent = new Date().getFullYear(); // Coloca automáticamente el año actual en el footer.
renderProducts(); // Dibuja todos los productos al cargar la página.
updateCart(); // Inicia contador y carrito vacíos.
