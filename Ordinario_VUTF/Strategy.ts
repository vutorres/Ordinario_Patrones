export interface PlayStrategy {
    move(playerName: string): void;
}

export class AggressiveStrategy implements PlayStrategy {
    move(playerName: string): void {
        console.log(`ESTRATEGIA: ${playerName} está jugando al ataque y buscando el arco.`);
    }
}

export class DefensiveStrategy implements PlayStrategy {
    move(playerName: string): void {
        console.log(`ESTRATEGIA: ${playerName} se mantiene en bloque bajo protegiendo el área.`);
    }
}