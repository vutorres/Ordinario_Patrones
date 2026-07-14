import { FootballPlayer } from "./Player.ts";

// Base Decorator
export abstract class PlayerDecorator extends FootballPlayer {
    protected player: FootballPlayer;

    constructor(player: FootballPlayer) {
        super();
        this.player = player;
        
        this.name = this.player.name;
        this.position = this.player.position;
    }
}

// Concrete Decorator
export class SpeedBootsDecorator extends PlayerDecorator {
    
    constructor(player: FootballPlayer) {
        super(player);
        
        // Modificación en el constructor
        this.pace = this.player.pace + 15;
        this.shooting = this.player.shooting;
    }

    override showStats(): void {
        console.log(
            `${this.name} (Totty) - Posición: ${this.position} | Ritmo: ${this.pace} | Tiro: ${this.shooting}`
        );
    }
}