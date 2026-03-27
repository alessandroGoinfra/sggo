import { Component, inject, output } from '@angular/core';
import { NavService } from '../../services/nav.service';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header
      class="relative flex items-center justify-between border-b-[5px] border-brand-gold bg-gradient-to-r from-[#0A6B35] via-[#118246] to-[#1A9B58] px-6 md:px-10 py-4 text-white z-50 shrink-0 shadow-lg">
      
      <!-- Texture overlay -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none opacity-10 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      <!-- Left: Brand -->
      <div class="relative z-10 flex items-center gap-4">
        <a href="/" class="flex items-center gap-3 text-white hover:opacity-80 transition-opacity">
          <div class="h-11 w-11 shrink-0 flex items-center justify-center bg-white rounded-full border-2 border-brand-gold p-1.5 shadow-sm">
            <img src="/assets/imgs/goinfra-logo.svg" alt="" class="h-full w-full object-contain" width="36" height="36" />
          </div>
          <div class="flex flex-col">
            <span class="text-[10px] font-bold text-white/80 uppercase tracking-widest leading-none">goinfra.go.gov.br</span>
            <h1 class="text-white text-sm md:text-base font-semibold leading-tight tracking-tight m-0 max-w-[min(100%,28rem)]">GOINFRA — Agência Goiana de Infraestrutura e Transportes · Design System</h1>
          </div>
        </a>
        <div class="hidden md:flex items-center gap-2 ml-2">
          <div class="h-4 w-px bg-white/20"></div>
          <span class="text-[10px] font-semibold uppercase tracking-widest bg-white/10 border border-white/20 px-3 py-1 rounded-full text-white/90">
            Versão 2.5
          </span>
        </div>
      </div>

      <!-- Right: Nav + Theme + User -->
      <div class="relative z-10 flex items-center gap-6">
        <div class="hidden lg:flex items-center gap-6">
          <a href="/implementation" class="text-white/80 text-sm font-medium hover:text-white transition-colors border-b-2 border-transparent hover:border-white/40 py-1">Documentação</a>
          <a href="#" class="text-white/80 text-sm font-medium hover:text-white transition-colors border-b-2 border-transparent hover:border-white/40 py-1">Tokens</a>
          <a href="#" class="text-white/80 text-sm font-medium hover:text-white transition-colors border-b-2 border-transparent hover:border-white/40 py-1">Suporte</a>
        </div>

        <button
          (click)="onToggleTheme()"
          class="size-10 flex items-center justify-center bg-white/10 hover:bg-white/20 transition-all rounded-full border border-white/20 hover:border-white/40 group"
          title="Alternar tema"
          aria-label="Alternar tema claro/escuro">
          <i data-lucide="sun-moon" class="w-5 h-5 text-white group-hover:scale-110 transition-transform"></i>
        </button>

        <div class="flex items-center gap-2 bg-white/10 rounded-full pl-1 pr-3 py-1 border border-white/20">
          <div class="size-8 rounded-full bg-gradient-to-br from-brand-gold to-amber-400 flex items-center justify-center text-slate-900 text-[11px] font-semibold shadow-inner">SG</div>
          <span class="text-white text-xs font-bold hidden md:block">Design-UX</span>
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  toggleTheme = output<void>();

  onToggleTheme() {
    this.toggleTheme.emit();
  }
}
