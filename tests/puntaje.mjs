// Comprueba la cuenta de los tres platos de El patio y los pedidos urgentes.
import assert from 'node:assert/strict';
import { Asado } from '../dist/asado.mjs';

function cocinar(nivel, alCentro) {
  const juego = new Asado(nivel);
  const platos = [];
  juego.light();
  for (let paso = 0; paso < 10000 && juego.state === 'play'; paso++) {
    juego.setHeat(juego.slots.some(p => p.express && p.status === 'cook') ? 2 : 1);
    juego.update(0.01);
    juego.slots.forEach((p, i) => {
      if (!juego.green(p)) return;
      // Tocar en el verde, pero fuera del centro, también permite servir.
      const marca = p.target - (alCentro(p) ? 0 : 0.6 * p.halfWidth);
      if (p.done < marca) return;
      juego.press(i);
      if (p.status === 'served') platos.push({ puntos: p.pts, urgente: p.express });
    });
  }
  assert.equal(juego.state, 'won');
  assert.equal(juego.lives, 3);
  return { juego, platos };
}

const patio = cocinar(0, p => p.serial === 2 || p.face === 1);
assert.equal(patio.juego.perfect, 1);
assert.deepEqual(patio.platos.map(p => p.puntos), [150, 135, 145]);
assert.equal(patio.juego.score, 430);

const perfecto = cocinar(0, () => true);
assert.deepEqual(perfecto.platos.map(p => p.puntos), [150, 160, 170]);
assert.equal(perfecto.juego.score, 480);

const final = cocinar(4, () => true);
assert.equal(final.platos.length, 12);
assert.equal(final.platos.filter(p => p.urgente).length, 4);
final.platos.forEach((p, i) => {
  assert.equal(p.puntos, 150 + Math.min(50, i * 10) + (p.urgente ? 30 : 0));
});
assert.equal(final.juego.score, 2370);

// El primer nivel permite practicar. En el segundo se acorta la espera.
for (const nivel of [0, 1]) {
  const juego = new Asado(nivel);
  juego.light();
  const corte = juego.slots[0];
  const tiempo = corte.remaining;
  juego.press(0);
  assert.equal(corte.remaining, tiempo - (nivel === 0 ? 0 : 0.87));
  assert.equal(corte.face, 0);
}
console.log('El patio: 430 y 480 puntos. La final: 2.370. Precisión, rachas, apuro y paciencia OK.');
