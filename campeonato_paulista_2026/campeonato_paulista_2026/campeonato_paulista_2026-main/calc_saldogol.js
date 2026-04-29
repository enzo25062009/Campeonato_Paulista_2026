export const calcularPontos = (v, e) => (v * 3) + e;

export const calcularSaldo = (gp, gc) => gp - gc;

export const calcularAproveitamento = (pts, j) => {
    if (j === 0) return 0;
    return ((pts / (j * 3)) * 100).toFixed(2);
};

export const ordenarPorPontos = (lista) => {
    return [...lista].sort((a, b) => b.pts - a.pts || calcularSaldo(b.gp, b.gc) - calcularSaldo(a.gp, a.gc));
};
