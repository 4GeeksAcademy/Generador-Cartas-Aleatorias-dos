// Seleccionamos la carta
const cards = document.querySelectorAll('.card');

// Lista del css
const palos = ['spade', 'club', 'heart', 'diamond'];

// Lista de números a asignar
const numeros = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

// Iteracion
cards.forEach(card => {
  // cambiar numero aleatoriamente
  const randomIndexPalo = Math.floor(Math.random() * palos.length);
  const paloAleatorio = palos[randomIndexPalo];
  
  // Reemplazamos la clase de la carta
  card.className = `card ${paloAleatorio}`;

  //Cambiar el número aleatoriamente
  const numberDiv = card.querySelector('.number');

  if (numberDiv) {
    // Generamos un índice aleatorio para seleccionar un número de la lista
    const randomIndexNumber = Math.floor(Math.random() * numeros.length);
    const numeroAleatorio = numeros[randomIndexNumber];

    // Cambiamos el contenido de texto del div 'number'
    numberDiv.textContent = numeroAleatorio;
  }
});