import { Game } from './game/game';
const g = new Game(); (window as any).__fk = g; void g.boot();
