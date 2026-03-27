import { Component, input, output, booleanAttribute } from '@angular/core';

@Component({
  selector: 'app-custom-switch',
  standalone: true,
  template: `
    <button
      type="button"
      role="switch"
      [attr.aria-checked]="isChecked()"
      (click)="onToggle()"
      [style.background-color]="isChecked() ? 'var(--brand-primary)' : 'var(--neutral-300)'"
      class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
      aria-label="Alternar interruptor">
      <span
        [class.translate-x-[22px]]="isChecked()"
        [class.translate-x-[2px]]="!isChecked()"
        class="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-md transition-transform duration-300 ease-in-out">
      </span>
    </button>
  `,
  styles: [`
    :host { display: inline-block; vertical-align: middle; }
    button { border: none; padding: 0; outline: none !important; }
  `]
})
export class CustomSwitchComponent {
  isChecked = input(false, { transform: booleanAttribute });
  toggle = output<boolean>();

  onToggle() {
    this.toggle.emit(!this.isChecked());
  }
}
