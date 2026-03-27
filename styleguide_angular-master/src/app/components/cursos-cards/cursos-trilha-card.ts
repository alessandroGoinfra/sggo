import { Component, input } from '@angular/core';

@Component({
  selector: 'app-cursos-trilha-card',
  standalone: true,
  template: `
    <div (click)="onClick()" class="group relative bg-white dark:bg-surface-background-dark rounded-2xl border border-slate-200/60 dark:border-[#1a2e24] shadow-[0_4px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 flex flex-col overflow-hidden hover:-translate-y-2 cursor-pointer w-full">
      <!-- Gradient Header -->
      <div [class]="'h-24 bg-gradient-to-br ' + gradient() + ' relative overflow-hidden'">
        <div class="absolute inset-0 opacity-10 blur-2xl transform scale-150 rotate-12 bg-white/30"></div>
        <div class="absolute -right-4 -bottom-4 opacity-[0.08] group-hover:scale-110 transition-transform duration-700">
          <i data-lucide="landmark" class="w-24 h-24"></i>
        </div>
      </div>

      <div class="px-6 pb-6 -mt-10 relative z-10 flex flex-col flex-grow">
        <!-- Icon Circle -->
        <div class="w-16 h-16 rounded-2xl bg-white dark:bg-background-dark shadow-xl shadow-slate-200/50 flex items-center justify-center border border-slate-100 dark:border-[#1a2e24] mb-4 group-hover:scale-110 transition-transform duration-500 overflow-hidden">
          <div [class]="iconColor() + ' opacity-80 group-hover:opacity-100 transition-all'">
            <i data-lucide="landmark" class="w-8 h-8"></i>
          </div>
        </div>
        
        <h4 class="text-slate-800 dark:text-white font-black text-base lg:text-lg mb-2 leading-tight tracking-tight group-hover:text-brand-primary transition-colors pr-4">{{ title() }}</h4>
        
        <div class="flex-grow">
          <p class="text-slate-500 dark:text-gray-400 text-xs font-medium leading-relaxed mb-6 group-hover:text-slate-600 dark:group-hover:text-gray-300 transition-colors line-clamp-3 group-hover:line-clamp-none">
            {{ description() }}
          </p>
        </div>

        <div class="pt-6 border-t border-slate-100 dark:border-[#1a2e24]">
          <div class="flex items-center gap-4 mb-5">
            <div class="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 dark:bg-white/5 rounded-lg border border-slate-100 dark:border-[#1a2e24] transition-colors group-hover:bg-brand-primary/5 group-hover:border-brand-primary/10">
              <i data-lucide="calendar" class="w-3.5 h-3.5 text-brand-primary/60"></i> 
              <span class="text-[11px] font-bold text-slate-600 dark:text-gray-300">{{ eventsCount() }} Eventos</span>
            </div>
            <div class="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 dark:bg-white/5 rounded-lg border border-slate-100 dark:border-[#1a2e24] transition-colors group-hover:bg-brand-primary/5 group-hover:border-brand-primary/10">
              <i data-lucide="clock" class="w-3.5 h-3.5 text-brand-primary/60"></i> 
              <span class="text-[11px] font-bold text-slate-600 dark:text-gray-300">{{ hoursCount() }} Horas</span>
            </div>
          </div>
          
          <button class="w-full py-3.5 bg-brand-primary text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-[0_8px_16px_rgba(0,177,64,0.25)] hover:shadow-[0_12px_24px_rgba(0,177,64,0.4)] hover:scale-[1.02] active:scale-95 transition-all duration-300 relative overflow-hidden group/btn">
            <span class="relative z-10 flex items-center justify-center gap-2">
              Explorar Trilha
              <i data-lucide="chevron-right" class="w-4 h-4 group-hover/btn:translate-x-1 transition-transform"></i>
            </span>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class CursosTrilhaCardComponent {
  title = input.required<string>();
  description = input<string>('');
  eventsCount = input<number>(0);
  hoursCount = input<number>(0);
  gradient = input<string>('from-blue-500/20 to-cyan-500/10');
  iconColor = input<string>('text-blue-500');
  action = input<() => void>();

  onClick() {
    const fn = this.action();
    if (fn) fn();
  }
}
