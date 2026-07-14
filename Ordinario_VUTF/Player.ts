import { PlayStrategy, AggressiveStrategy } from "./Strategy.ts";

export interface Prototype<T> {
    clone(): T;
}

export class FootballPlayer implements Prototype<FootballPlayer> {
    public name: string = "Juvenil Genérico";
    public position: string = "Banca";
    public pace: number = 50;
    public shooting: number = 50;
    
    // Propiedad privada para la estrategia e inicialización por defecto
    private movementStrategy: PlayStrategy;

    constructor() {
        this.movementStrategy = new AggressiveStrategy();
    }

    public setMovementStrategy(strategy: PlayStrategy): void {
        this.movementStrategy = strategy;
    }

    public performPlay(): void {
        this.movementStrategy.move(this.name);
    }

    public clone(): FootballPlayer {
        const clone = new FootballPlayer();
        clone.name = this.name;
        clone.position = this.position;
        clone.pace = this.pace;
        clone.shooting = this.shooting;
        clone.movementStrategy = this.movementStrategy;
        return clone;
    }

    public showStats(): void {
        console.log(
            `${this.name} - Posición: ${this.position} | Ritmo: ${this.pace} | Tiro: ${this.shooting}`
        );
    }
}

export class AcademyPlayerBuilder {

    private computer: FootballPlayer;

    constructor() {
        this.computer = new FootballPlayer();
    }

    setName(name: string): AcademyPlayerBuilder {
        this.computer.name = name;
        return this;
    }

    setPosition(position: string): AcademyPlayerBuilder {
        this.computer.position = position;
        return this;
    }

    setStats(pace: number, shooting: number): AcademyPlayerBuilder {
        this.computer.pace = pace;
        this.computer.shooting = shooting;
        return this;
    }

    build(): FootballPlayer {
        return this.computer;
    }
}