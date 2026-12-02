const nomes = ["Pedro", "Camila", "Lucas", "Mariana", "Gabriel", "Sofia"];

export function aleatorio(lista) {
    const posicao = Math.floor(Math.random() * lista.length);
    return lista[posicao];
}

export const nome = aleatorio(nomes);