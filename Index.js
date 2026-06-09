/**
 * Calcula o saldo de partidas rankeadas.
 * Saldo = Vitórias - Derrotas
 */
function calcularSaldoRanqueado(vitorias, derrotas) {
    return vitorias - derrotas;
}

/**
 * Determina o nível do jogador com base na quantidade de VITÓRIAS.
 */
function determinarNivel(vitorias) {
    let nivel = "";

    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else { // vitorias >= 101
        nivel = "Imortal";
    }

    return nivel;
}

/**
 * Função principal que orquestra a lógica e exibe a mensagem final.
 */
function exibirResultado(vitorias, derrotas) {
    const saldo = calcularSaldoRanqueado(vitorias, derrotas);
    const nivel = determinarNivel(vitorias);
    
    console.log(`O Herói tem um saldo de **${saldo}** e está no nível de **${nivel}**`);
}

// --- Execução do Teste ---
// Modifique os valores abaixo para testar outros cenários
const vitoriasJogador = 75;
const derrotasJogador = 20;

exibirResultado(vitoriasJogador, derrotasJogador);