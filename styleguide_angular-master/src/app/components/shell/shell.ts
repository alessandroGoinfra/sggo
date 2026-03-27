import { Component, inject, AfterViewInit, computed } from '@angular/core';
import { RouterOutlet, ActivatedRoute, Router } from '@angular/router';
import { NavService } from '../../services/nav.service';
import { toggleThemeAndSyncIframe } from '../../utils/theme';
import { HeaderComponent } from '../header/header';
import { SidebarComponent } from '../sidebar/sidebar';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, SidebarComponent],
  template: `
    <div class="bg-gray-50 dark:bg-background-dark text-slate-900 dark:text-gray-100 min-h-screen flex flex-col h-full overflow-hidden">

      <!-- Top Header -->
      <app-header (toggleTheme)="onToggleTheme()"></app-header>

      <!-- Content area: Sidebar + Main -->
      <div class="flex flex-1 min-h-0 overflow-hidden">

        <!-- Sidebar -->
        <app-sidebar></app-sidebar>

        <!-- Main content -->
        <main class="flex-1 flex flex-col min-h-0 bg-slate-50 dark:bg-background-dark overflow-hidden relative">

          <!-- Sub-header / breadcrumb bar -->
          <header class="h-14 bg-white/80 dark:bg-surface-background-dark/80 backdrop-blur-md border-b border-gray-100 dark:border-[#1a2e24] px-8 flex items-center justify-between shrink-0">
            <div class="text-sm font-semibold text-brand-primary uppercase tracking-widest">
              {{ pageTitle() }}
            </div>
            <div class="flex items-center gap-4">
              <div class="text-[10px] uppercase font-semibold bg-brand-primary/10 px-3 py-1 rounded-full text-brand-primary border border-brand-primary/20">
                {{ filePathLabel() }}
              </div>
            </div>
          </header>

          <!-- Router outlet (DocViewerComponent) — min-h-0 permite altura correta do iframe no flex -->
          <div class="flex-1 relative min-h-0 overflow-auto">
            <router-outlet></router-outlet>
          </div>

          <!-- Footer -->
          <footer class="w-full bg-white dark:bg-surface-background-dark border-t border-[#e2e8f0] dark:border-[#1a2e24] grid grid-cols-1 md:grid-cols-3 gap-6 text-slate-400 px-8 py-4 shrink-0">
            <div>
              <h4 class="font-bold text-brand-primary uppercase text-[10px] tracking-wider mb-1">Localização</h4>
              <p class="text-[11px] leading-tight text-slate-500 m-0">Av. Gov. José Ludovico de Almeida, 20 — Caiçara</p>
              <p class="text-[11px] leading-tight text-slate-500 m-0">Goiânia/GO · CEP 74.775-013</p>
            </div>
            <div>
              <h4 class="font-bold text-brand-primary uppercase text-[10px] tracking-wider mb-1">Contato</h4>
              <p class="text-[11px] leading-tight text-slate-500 m-0">Tel: (62) 3265-4000</p>
              <p class="text-[11px] leading-tight text-slate-500 m-0">goinfra.go.gov.br</p>
            </div>
            <div class="flex justify-end items-center opacity-80 hover:opacity-100 transition-opacity">
              <img
                src="/assets/imgs/goinfra-footer-logo.png"
                alt="Governo de Goiás"
                class="h-8 w-auto object-contain"
              />
            </div>
          </footer>
        </main>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; height: 100%; }
  `]
})
export class ShellComponent implements AfterViewInit {
  private navService = inject(NavService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  pageTitle = computed(() => this.navService.getTitle(this.navService.activeId()));
  filePathLabel = computed(() => {
    const layout = this.navService.getLayout(this.navService.activeId());
    return `Layout: ${layout}`;
  });

  ngAfterViewInit() {
    this.initLucide();
  }

  onToggleTheme() {
    toggleThemeAndSyncIframe();
  }

  private initLucide() {
    if (typeof (window as any)['lucide'] !== 'undefined') {
      (window as any)['lucide'].createIcons();
    }
  }
}
