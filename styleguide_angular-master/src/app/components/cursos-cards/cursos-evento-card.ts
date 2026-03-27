import { Component, input } from '@angular/core';

@Component({
  selector: 'app-cursos-evento-card',
  standalone: true,
  template: `
    <div class="bg-white dark:bg-surface-background-dark rounded-lg border border-slate-200 dark:border-[#1a2e24] shadow-sm overflow-hidden group hover:shadow-xl transition-all w-full">
      <div class="p-8 flex flex-col items-center">
        <div class="w-20 h-20 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-[#1a2e24] rounded-full flex items-center justify-center mb-6">
          <i data-lucide="landmark" class="w-8 h-8 text-brand-primary opacity-20"></i>
        </div>
        <h4 class="text-slate-800 dark:text-white font-black text-sm mb-2 text-center">{{ title() }}</h4>
        <p class="text-slate-400 dark:text-gray-400 text-[10px] mb-6 text-center">
          {{ formattedDescription() }}
          <span class="text-brand-primary underline cursor-pointer ml-1">Ver mais</span>
        </p>
        <div class="w-full space-y-3 mb-6">
          <div class="flex items-center justify-between text-[10px] font-black text-slate-500 dark:text-gray-400 uppercase">
            <div class="flex items-center gap-1.5">
              <i data-lucide="clock" class="w-3 h-3 text-slate-300"></i> 
              {{ duration() }}
            </div>
            <i data-lucide="file-text" class="w-3 h-3 text-slate-300"></i>
          </div>
          <div class="flex items-center justify-between text-[10px] font-black text-slate-500 dark:text-gray-400 uppercase">
            <div class="flex items-center gap-1.5">
              <i data-lucide="briefcase" class="w-3 h-3 text-slate-300"></i> 
              {{ type() }}
            </div>
            <i data-lucide="bookmark" class="w-3 h-3 text-slate-300"></i>
          </div>
        </div>
        <button (click)="onClick()" class="w-full py-3 bg-brand-primary text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-brand-primary/90 transition-all shadow-md shadow-brand-primary/10">
          Inscrever-se
        </button>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class CursosEventoCardComponent {
  title = input.required<string>();
  duration = input<string>('0 min');
  type = input<string>('Evento');
  description = input<string>('');
  action = input<() => void>();

  formattedDescription() {
    const desc = this.description();
    return desc.length > 40 ? desc.substring(0, 40) + '...' : desc;
  }

  onClick() {
    const fn = this.action();
    if (fn) fn();
  }
}
