import { Component, input } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-cursos-profile-card',
  standalone: true,
  imports: [NgFor],
  template: `
    <div class="bg-white dark:bg-surface-background-dark p-8 rounded-lg border border-slate-200 dark:border-[#1a2e24] shadow-sm flex flex-col items-center text-center w-full">
      <div class="w-24 h-24 rounded-full bg-slate-200 dark:bg-white/5 mb-4 overflow-hidden border-4 border-slate-50 dark:border-[#1a2e24] flex items-center justify-center">
        <i data-lucide="user" class="w-16 h-16 text-slate-400"></i>
      </div>
      <h3 class="font-black text-slate-800 dark:text-white text-lg leading-tight">{{ name() }}</h3>
      <p class="text-[10px] uppercase font-black text-slate-400 dark:text-gray-500 tracking-widest mt-1">{{ unit() }}</p>
      <div class="mt-6 flex flex-wrap justify-center gap-2">
        <span *ngFor="let tag of tags()" class="px-3 py-1 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-gray-300 rounded-full text-[10px] font-bold">
          {{ tag }}
        </span>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class CursosProfileCardComponent {
  name = input.required<string>();
  unit = input<string>('');
  tags = input<string[]>([]);
}
