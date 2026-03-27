import { Injectable, signal } from '@angular/core';

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  layout: string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const NAV_SECTIONS: NavSection[] = [
  {
    title: 'ESTRUTURA',
    items: [
      { id: 'identity',    label: 'Identidade Visual',  icon: 'shield',         layout: 'docs/identity.html' },
      { id: 'foundations', label: 'Design Tokens',      icon: 'palette',        layout: 'docs/foundations.html' },
      { id: 'typography',  label: 'Tipografia',         icon: 'type',           layout: 'docs/typography.html' },
      { id: 'implementation', label: 'Guia de Implementação', icon: 'code-2',    layout: 'docs/implementation.html' },
    ],
  },
  {
    title: 'GERENCIAR',
    items: [
      { id: 'buttons',        label: 'Botões (Buttons)',              icon: 'mouse-pointer-2',    layout: 'docs/buttons.html' },
      { id: 'inputs',         label: 'Campos (Inputs)',               icon: 'text-cursor-input',  layout: 'docs/inputs.html' },
      { id: 'datepicker',     label: 'Datepicker Avançado',           icon: 'calendar-days',      layout: 'docs/datepicker.html' },
      { id: 'cards',          label: 'Cards & Elevação',              icon: 'layout',             layout: 'docs/cards.html' },
      { id: 'switches',       label: 'Switches (Toggles)',            icon: 'toggle-right',       layout: 'docs/switches.html' },
      { id: 'tables',         label: 'Tabelas (Tables)',              icon: 'table',              layout: 'docs/tables.html' },
      { id: 'modals',         label: 'Modais (Modals)',               icon: 'box',                layout: 'docs/modals.html' },
      { id: 'badges',         label: 'Badges & Etiquetas',            icon: 'tag',                layout: 'docs/badges.html' },
      { id: 'columns',        label: 'Colunas (Layout)',              icon: 'columns',            layout: 'docs/columns.html' },
      { id: 'profile-panel',  label: 'Perfil do Usuário',            icon: 'user-circle',        layout: 'docs/profile-panel.html' },
      { id: 'alerts',         label: 'Alertas & Feedback',            icon: 'alert-triangle',     layout: 'docs/alerts.html' },
      { id: 'pagination',     label: 'Paginação',                    icon: 'columns-2',          layout: 'docs/pagination.html' },
      { id: 'avatars',        label: 'Avatares (Avatars)',            icon: 'smile',              layout: 'docs/avatars.html' },
      { id: 'spinners',       label: 'Loaders & Spinners',           icon: 'loader-2',           layout: 'docs/spinners.html' },
      { id: 'breadcrumbs',    label: 'Migalhas de Pão (Breadcrumbs)',icon: 'chevron-right',      layout: 'docs/breadcrumbs.html' },
      { id: 'accordion',      label: 'Sanfona (Accordion)',           icon: 'list-collapse',      layout: 'docs/accordion.html' },
      { id: 'progress',       label: 'Progresso (Progress)',          icon: 'bar-chart-horizontal',layout: 'docs/progress.html' },
      { id: 'tooltip',        label: 'Tooltip (Dica)',                icon: 'message-square-plus',layout: 'docs/tooltip.html' },
      { id: 'dropdowns',      label: 'Menu Suspenso (Dropdown)',      icon: 'chevron-down-square',layout: 'docs/dropdowns.html' },
      { id: 'offcanvas',      label: 'Gaveta Lateral (Offcanvas)',    icon: 'panel-right-open',   layout: 'docs/offcanvas.html' },
      { id: 'checkbox-radio', label: 'Checkbox & Radio',             icon: 'check-square',       layout: 'docs/checkbox-radio.html' },
      { id: 'timeline',       label: 'Linha do Tempo (Timeline)',     icon: 'git-commit',         layout: 'docs/timeline.html' },
      { id: 'stepper',        label: 'Passo a Passo (Stepper)',       icon: 'footprints',         layout: 'docs/stepper.html' },
      { id: 'stats',          label: 'Estatísticas (Stats)',          icon: 'bar-chart-3',        layout: 'docs/stats.html' },
      { id: 'empty-states',   label: 'Estados Vazios (Empty)',        icon: 'inbox',              layout: 'docs/empty-states.html' },
      { id: 'toasts',         label: 'Notificações (Toasts)',         icon: 'bell-ring',          layout: 'docs/toasts.html' },
      { id: 'avatar-group',   label: 'Grupo de Avatares',            icon: 'users',              layout: 'docs/avatar-group.html' },
      { id: 'devices',        label: 'Mockups (Devices)',             icon: 'smartphone',         layout: 'docs/devices.html' },
      { id: 'charts',         label: 'Gráficos (Charts)',             icon: 'pie-chart',          layout: 'docs/charts.html' },
      { id: 'accessibility',  label: 'Acessibilidade (WCAG)',         icon: 'accessibility',      layout: 'docs/accessibility.html' },
      { id: 'chat',           label: 'Chat de Mensagens',             icon: 'message-square',     layout: 'docs/chat.html' },
      { id: 'rich-editor',    label: 'Editor Rico (Colar)',           icon: 'clipboard-edit',     layout: 'docs/rich-editor.html' },
    ],
  },
  {
    title: 'LAYOUTS E PÁGINAS',
    items: [
      { id: 'login',   label: 'Tela de Login',       icon: 'log-in',     layout: 'login.html' },
      { id: 'header',  label: 'Header (Cabeçalho)',  icon: 'panel-top',  layout: 'docs/header.html' },
      { id: 'sidebar', label: 'Sidebar (Menu Lateral)', icon: 'panel-left', layout: 'docs/sidebar.html' },
      { id: 'footer',  label: 'Footer (Rodapé)',     icon: 'panel-bottom',layout: 'docs/footer.html' },
    ],
  },
  {
    title: 'MODELOS',
    items: [
      { id: 'admin-layout', label: 'Template GOINFRA',  icon: 'layout-template', layout: 'templates/admin-layout.html' },
    ],
  },
];

/** Flat map id → NavItem */
export const NAV_MAP = new Map<string, NavItem>(
  NAV_SECTIONS.flatMap((s) => s.items.map((item) => [item.id, item]))
);

@Injectable({ providedIn: 'root' })
export class NavService {
  /** Currently active page ID */
  readonly activeId = signal<string>('login');

  /** Currently active NavItem */
  get activeItem(): NavItem | undefined {
    return NAV_MAP.get(this.activeId());
  }

  setActive(id: string): void {
    this.activeId.set(id);
  }

  getLayout(id: string): string {
    return NAV_MAP.get(id)?.layout ?? 'login.html';
  }

  getTitle(id: string): string {
    const item = NAV_MAP.get(id);
    if (!item) return 'Início';
    return item.label;
  }
}
