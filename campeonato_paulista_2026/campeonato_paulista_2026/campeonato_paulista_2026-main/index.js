// modulos externos
import express from 'express';
import { times } from './bd.js';
import * as calc from './calc_saldogol.js';

const app = express();

// Ordenar times por pontuação (Base de todas as consultas)
const timesOrdenados = calc.ordenarPorPontos(times);

// Estatísticas de um time específico
app.get('/times/:nome', (req, res) => {
    const time = times.find(t => t.time.toLowerCase() === req.params.nome.toLowerCase());
    if (time) {
        const stats = {
            ...time,
            saldoGols: calc.calcularSaldo(time.gp, time.gc),
            aproveitamento: `${calc.calcularAproveitamento(time.pts, time.j)}%`
        };
        res.json(stats);
    } else {
        res.status(404).send('Time não encontrado');
    }
});

// 8 Melhores times (Top 8)
app.get('/top8', (req, res) => {
    res.json(timesOrdenados.slice(0, 8));
});

// 4 Times com maior saldo de gols
app.get('/top-saldo', (req, res) => {
    const porSaldo = [...times].sort((a, b) => calc.calcularSaldo(b.gp, b.gc) - calc.calcularSaldo(a.gp, a.gc));
    res.json(porSaldo.slice(0, 4).map(t => ({ 
        time: t.time, 
        saldo: calc.calcularSaldo(t.gp, t.gc) 
    })));
});

// Rota: Times classificados para a próxima fase (Top 8 oficial)
app.get('/classificados', (req, res) => {
    const classificados = timesOrdenados.slice(0, 8);
    res.json({ mensagem: "Times nas Quartas de Final", times: classificados });
});

// Percentual de desempenho de todos os times
app.get('/desempenho', (req, res) => {
    const desempenho = timesOrdenados.map(t => ({
        time: t.time,
        pts: t.pts,
        aproveitamento: `${calc.calcularAproveitamento(t.pts, t.j)}%`
    }));
    res.json(desempenho);
});

// Quantidade de times requisitada pelo usuário (via Query String)
app.get('/api/times', (req, res) => {
    const limit = parseInt(req.query.limit) || times.length;
    res.json(timesOrdenados.slice(0, limit));
});

//links pra pesquisa

//estatiscas de um time
//http://localhost:3000/times/nomeDoTime

//saldo de gol 
//http://localhost:3000/top-saldo

//classificados
//http://localhost:3000/classificados

//desempenho 
//http://localhost:3000/desempenho

//quantidade de times
//http://localhost:3000/api/times?limit=5
//mude o numero dps de limit para definir quantos times aparecem



app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'));