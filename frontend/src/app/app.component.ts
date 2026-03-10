import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen bg-gray-50">
      <nav class="bg-indigo-700 text-white shadow-lg">
        <div class="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <span class="text-2xl">🏠</span>
            <span class="font-bold text-xl">Insurance Gap Analyser</span>
          </div>
          <div class="flex gap-6">
            <a routerLink="/dashboard" routerLinkActive="underline"
               class="hover:text-indigo-200 transition-colors font-medium">Dashboard</a>
            <a routerLink="/rooms" routerLinkActive="underline"
               class="hover:text-indigo-200 transition-colors font-medium">My Rooms</a>
          </div>
        </div>
      </nav>
      <main class="max-w-6xl mx-auto px-4 py-8">
        <router-outlet />
      </main>
    </div>
  `
})
export class AppComponent {}