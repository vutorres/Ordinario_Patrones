import { ClubStadium } from "./Stadium.ts";
import { AcademyPlayerBuilder, FootballPlayer } from "./Player.ts";
import { DefensiveStrategy } from "./Strategy.ts";
import { SpeedBootsDecorator } from "./Decorator.ts";

function main(): void {
    // Uso de Singleton
    const stadium = ClubStadium.getInstance();

    // Uso de Builder
    const builder = new AcademyPlayerBuilder();
    const starPlayer = builder
        .setName("Victor Uriel")
        .setPosition("Mediapunta")
        .setStats(85, 88)
        .build();

    stadium.registerPlayer(starPlayer);

    // Uso de Prototype 
    const academyPrototype = new FootballPlayer();
    academyPrototype.name = "Canterano Base";
    academyPrototype.position = "Defensa";
    academyPrototype.pace = 65;
    academyPrototype.shooting = 40;

    console.log("\nClonando jugadores.....");
    
    // Clonamos para generar el Defensa 1
    const defender1 = academyPrototype.clone();
    defender1.name = "Denzel Dumfries";
    stadium.registerPlayer(defender1);

    // Clonamos para generar el Defensa 2
    const defender2 = academyPrototype.clone();
    defender2.name = "Ibrahima Konate";
    defender2.pace = 70; // 
    stadium.registerPlayer(defender2);

    // Uso de Strategy 
    console.log("\n=== Cambios de Estrategia de Juego - Entrenamiento ===");
    starPlayer.performPlay(); // Por defecto corre la agresiva
    starPlayer.setMovementStrategy(new DefensiveStrategy());
    starPlayer.performPlay();

    // Uso de Decorator
    console.log("\n=== Aplicando Mejoras con Decorator ===");
    const fastDefender = new SpeedBootsDecorator(defender1);
    
    stadium.registerPlayer(fastDefender);

    // Mostramos toda la plantilla final en el estadio
    stadium.showSquad();
}

main();