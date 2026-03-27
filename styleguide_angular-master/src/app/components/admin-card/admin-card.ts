import { Component, input } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-admin-card',
  standalone: true,
  imports: [NgIf],
  template: `
    <div class="flex flex-col p-6 bg-white dark:bg-surface-background-dark border border-neutral-300 dark:border-[#1a2e24] rounded-lg shadow-sm hover:shadow-premium transition-shadow group">
      <div class="flex items-center justify-between mb-4">
        <div class="p-2.5 bg-[#FDF2F4] dark:bg-[#3d1a22] text-brand-primary rounded-lg group-hover:scale-110 transition-transform">
          <i [attr.data-lucide]="icon()" class="w-6 h-6"></i>
        </div>
        <span *ngIf="badge()"
          class="text-[10px] font-black uppercase bg-neutral-100 dark:bg-white/5 text-text-secondary dark:text-gray-300 px-2 py-1 rounded">
          {{ badge() }}
        </span>
      </div>
      <h3 class="text-2xl font-bold text-text-primary dark:text-white mb-1 tracking-tight">{{ value() }}</h3>
      <p class="text-sm font-bold text-text-primary dark:text-gray-200 mb-1 leading-snug">{{ title() }}</p>
      <p class="text-xs text-text-secondary dark:text-gray-400 leading-normal">{{ description() }}</p>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class AdminCardComponent {
  title = input.required<string>();
  value = input.required<string>();
  icon = input<string>('activity');
  badge = input<string>();
  description = input<string>();
}
