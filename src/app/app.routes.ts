import { Routes } from '@angular/router';
import { MathGameComponent } from './components/math-game/math-game.component';
import { InterfazJuegoComponent } from './components/interfaz-juego/interfaz-juego.component';

export const routes: Routes = [
    {path: '', component: InterfazJuegoComponent},
    {path: 'juego', component: MathGameComponent},
    {path: '**', redirectTo: ''}
];