import {
  Component,
  inject,
  OnInit,
  OnDestroy,
  signal,
  ElementRef,
  ViewChild,
  AfterViewInit,
} from '@angular/core';
import { NgIf } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { NavService } from '../../services/nav.service';

@Component({
  selector: 'app-doc-viewer',
  standalone: true,
  template: `
    <!-- Loading overlay -->
    <div
      *ngIf="loading()"
      class="absolute inset-0 flex items-center justify-center bg-slate-50/80 dark:bg-background-dark/80 z-10 backdrop-blur-sm">
      <div class="flex flex-col items-center gap-3">
        <div class="w-10 h-10 rounded-full border-4 border-brand-primary/20 border-t-brand-primary animate-spin"></div>
        <span class="text-xs font-semibold text-slate-400 uppercase tracking-widest">Carregando...</span>
      </div>
    </div>

    <iframe
      #previewFrame
      id="component-preview"
      class="w-full h-full border-0"
      [src]="iframeSrc()"
      (load)="onIframeLoad()"
      title="Prévia do componente">
    </iframe>
  `,
  styles: [`
    :host {
      display: block;
      position: relative;
      width: 100%;
      min-height: calc(100dvh - 13.5rem);
      height: calc(100dvh - 13.5rem);
    }
    iframe {
      display: block;
      width: 100%;
      min-height: calc(100dvh - 13.5rem);
      height: calc(100dvh - 13.5rem);
      border: 0;
    }
  `],
  imports: [NgIf],
})
export class DocViewerComponent implements OnInit, AfterViewInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private navService = inject(NavService);
  private sanitizer = inject(DomSanitizer);
  private sub?: Subscription;

  @ViewChild('previewFrame') frameRef?: ElementRef<HTMLIFrameElement>;

  iframeSrc = signal<SafeResourceUrl>(this.sanitizer.bypassSecurityTrustResourceUrl('about:blank'));
  loading = signal(true);

  ngOnInit() {
    this.sub = this.route.paramMap.subscribe((params) => {
      const pageId = params.get('pageId') ?? 'login';
      this.navService.setActive(pageId);
      const layout = this.navService.getLayout(pageId);
      this.loading.set(true);
      
      const safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(`pages/${layout}`);
      this.iframeSrc.set(safeUrl);
    });
  }

  ngAfterViewInit() {}

  onIframeLoad() {
    this.loading.set(false);
    // Sync dark mode
    const iframe = this.frameRef?.nativeElement;
    if (!iframe?.contentDocument) return;
    const isDark = document.documentElement.classList.contains('dark');
    iframe.contentDocument.documentElement.classList.toggle('dark', isDark);
    // Re-init lucide inside iframe
    const iframeWin = iframe.contentWindow as any;
    if (iframeWin?.lucide) {
      iframeWin.lucide.createIcons();
    }
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
