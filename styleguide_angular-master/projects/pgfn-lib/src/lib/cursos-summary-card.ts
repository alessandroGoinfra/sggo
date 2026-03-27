import { Component, input } from '@angular/core';

@Component({
  selector: 'app-cursos-summary-card',
  standalone: true,
  template: `
    <div (click)="onClick()" class="bg-white dark:bg-[#1a0c10] p-6 rounded-lg border border-slate-200 dark:border-[#3d2228] shadow-sm h-48 flex flex-col justify-between group hover:border-[#9E1830]/30 transition-all cursor-pointer">
      <h4 class="font-black text-slate-800 dark:text-white tracking-tight">{{ title() }}</h4>
      <button class="w-full py-2.5 bg-[#9E1830] text-white rounded-xl text-[10px] font-black uppercase tracking-widest opacity-80 hover:opacity-100 transition-opacity">
        Visualizar
      </button>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class CursosSummaryCardComponent {
  title = input.required<string>();
  action = input<() => void>();

  onClick() {
    const fn = this.action();
    if (fn) fn();
  }
}
