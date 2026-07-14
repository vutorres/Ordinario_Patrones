import { FootballPlayer } from "./Player.ts";

export class ClubStadium {
    private static instance: ClubStadium;
    private registeredPlayers: FootballPlayer[] = [];

    private constructor() {}

    public static getInstance(): ClubStadium {
        if (!ClubStadium.instance) {
            ClubStadium.instance = new ClubStadium();
            console.log("Estadio del Real Madrdid F.C inicializado (Instancia Única).");
        }
        return ClubStadium.instance;
    }

    public registerPlayer(player: FootballPlayer): void {
        this.registeredPlayers.push(player);
        console.log(`Jugador [${player.name}] inscrito en el Santiago Bernabeu para su debut.`);
    }

    public showSquad(): void {
        console.log("\n--- PLANTILLA DEL CLUB EN EL ESTADIO ---");
        console.log(`Total Jugadores: ${this.registeredPlayers.length}`);
        this.registeredPlayers.forEach(player => player.showStats());
    }
}