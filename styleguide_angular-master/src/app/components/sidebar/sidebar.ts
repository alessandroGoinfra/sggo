import { Component, inject, signal, AfterViewInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { NavService, NAV_SECTIONS } from '../../services/nav.service';
import { toggleThemeAndSyncIframe } from '../../utils/theme';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [NgFor],
  template: `
    <aside
      [class.collapsed]="collapsed()"
      class="w-72 bg-white dark:bg-surface-background-dark border-r border-[#e2e8f0] dark:border-[#1a2e24] flex flex-col shrink-0 h-full overflow-visible relative">

      <!-- Floating Toggle -->
      <button id="toggle-sidebar-btn" (click)="toggleSidebar()" aria-label="Recolher menu lateral">
        <i data-lucide="chevron-left" class="w-4 h-4"></i>
      </button>

      <!-- Brand -->
      <div class="sidebar-header-brand p-6 border-b border-slate-50 dark:border-[#1a2e24] flex items-center gap-3 shrink-0">
        <div class="h-11 w-11 shrink-0 flex items-center justify-center rounded-xl bg-white dark:bg-slate-800 p-1.5 shadow-md ring-1 ring-slate-200 dark:ring-slate-600">
          <img src="/assets/imgs/goinfra-logo.svg" alt="GOINFRA" class="h-full w-full object-contain" width="36" height="36" />
        </div>
        <div class="sidebar-header-text">
          <h3 class="text-slate-900 dark:text-white leading-tight font-semibold m-0">GOINFRA</h3>
          <p class="text-[10px] text-slate-400 uppercase tracking-tighter m-0">Governo de Goiás</p>
        </div>
      </div>

      <!-- Nav -->
      <nav class="flex-1 overflow-y-auto overflow-x-hidden pt-0 space-y-1" id="sidebar-nav">
        <ng-container *ngFor="let section of sections">
          <h2 class="sidebar-section-label px-6 py-2 text-[11px] font-semibold text-slate-400 uppercase tracking-widest mt-5 mb-1">
            {{ section.title }}
          </h2>
          <button
            *ngFor="let item of section.items"
            class="sidebar-link"
            [class.active]="navService.activeId() === item.id"
            [attr.data-id]="item.id"
            (click)="navigateTo(item.id)"
            [attr.aria-current]="navService.activeId() === item.id ? 'page' : null">
            <i [attr.data-lucide]="item.icon" class="w-4 h-4 shrink-0"></i>
            <span class="sidebar-text">{{ item.label }}</span>
          </button>
        </ng-container>
        <div class="h-4"></div>
      </nav>

      <!-- Theme Toggle -->
      <div class="p-4 border-t border-gray-100 dark:border-[#1a2e24] shrink-0">
        <button
          (click)="onToggleTheme()"
          class="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer border-none bg-transparent"
          aria-label="Alternar tema">
          <span class="flex items-center gap-3">
            <i data-lucide="sun-moon" class="w-5 h-5"></i>
            <span class="sidebar-text">Alternar Tema</span>
          </span>
        </button>
      </div>
    </aside>
  `,
})
export class SidebarComponent implements AfterViewInit {
  navService = inject(NavService);
  sections = NAV_SECTIONS;
  collapsed = signal(false);

  ngAfterViewInit() {
    this.initLucide();
  }

  toggleSidebar() {
    this.collapsed.update((v) => !v);
    // Re-render lucide icons after transition
    setTimeout(() => this.initLucide(), 350);
  }

  navigateTo(id: string) {
    this.navService.setActive(id);
    // Trigger route navigation – let the shell handle it via router
    window.location.hash = `#/${id}`;
    setTimeout(() => this.initLucide(), 50);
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
