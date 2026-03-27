const components = {
    // Fundamentos
    'identity': { title: 'Identidade Visual', layout: 'docs/identity.html' },
    'foundations': { title: 'Design Tokens', layout: 'docs/foundations.html' },
    'typography': { title: 'Tipografia', layout: 'docs/typography.html' },

    // Componentes Atômicos
    'buttons': { title: 'Componentes: Botões', layout: 'docs/buttons.html' },
    'inputs': { title: 'Componentes: Campos', layout: 'docs/inputs.html' },
    'datepicker': { title: 'Componentes: Datepicker Avançado', layout: 'docs/datepicker.html' },
    'cards': { title: 'Componentes: Cards', layout: 'docs/cards.html' },
    'switches': { title: 'Componentes: Switches', layout: 'docs/switches.html' },
    'tables': { title: 'Componentes: Tabelas', layout: 'docs/tables.html' },
    'modals': { title: 'Componentes: Modais', layout: 'docs/modals.html' },
    'badges': { title: 'Componentes: Badges', layout: 'docs/badges.html' },
    'columns': { title: 'Componentes: Colunas', layout: 'docs/columns.html' },
    'profile-panel': { title: 'Componentes: Perfil do Usuário', layout: 'docs/profile-panel.html' },
    'alerts': { title: 'Componentes: Alertas', layout: 'docs/alerts.html' },
    'tabs': { title: 'Componentes: Tabs', layout: 'docs/tabs.html' },
    'pagination': { title: 'Componentes: Paginação', layout: 'docs/pagination.html' },
    'avatars': { title: 'Componentes: Avatares', layout: 'docs/avatars.html' },
    'spinners': { title: 'Componentes: Loaders & Spinners', layout: 'docs/spinners.html' },
    'breadcrumbs': { title: 'Componentes: Migalhas de Pão', layout: 'docs/breadcrumbs.html' },
    'accordion': { title: 'Componentes: Sanfona (Accordion)', layout: 'docs/accordion.html' },
    'progress': { title: 'Componentes: Progresso', layout: 'docs/progress.html' },
    'tooltip': { title: 'Componentes: Tooltip', layout: 'docs/tooltip.html' },
    'dropdowns': { title: 'Componentes: Menus Suspensos', layout: 'docs/dropdowns.html' },
    'offcanvas': { title: 'Componentes: Gaveta Lateral (Offcanvas)', layout: 'docs/offcanvas.html' },
    'checkbox-radio': { title: 'Componentes: Checkbox & Radio', layout: 'docs/checkbox-radio.html' },
    'timeline': { title: 'Componentes: Linha do Tempo', layout: 'docs/timeline.html' },
    'stepper': { title: 'Componentes: Passo a Passo (Stepper)', layout: 'docs/stepper.html' },
    'stats': { title: 'Componentes: Estatísticas (Stats)', layout: 'docs/stats.html' },
    'empty-states': { title: 'Componentes: Estados Vazios', layout: 'docs/empty-states.html' },
    'toasts': { title: 'Componentes: Notificações (Toasts)', layout: 'docs/toasts.html' },
    'avatar-group': { title: 'Componentes: Grupo de Avatares', layout: 'docs/avatar-group.html' },
    'devices': { title: 'Componentes: Mockups (Devices)', layout: 'docs/devices.html' },
    'charts': { title: 'Componentes: Gráficos (Charts)', layout: 'docs/charts.html' },
    'accessibility': { title: 'Recursos: Acessibilidade (WCAG)', layout: 'docs/accessibility.html' },
    'chat': { title: 'Componentes: Chat de Mensagens', layout: 'docs/chat.html' },
    'rich-editor': { title: 'Componentes: Editor de Texto Rico (Pasting)', layout: 'docs/rich-editor.html' },

    // Layouts e Páginas
    'login': { title: 'Layout: Tela de Login', layout: 'login.html' },
    'header': { title: 'Layout: Header (Cabeçalho)', layout: 'docs/header.html' },
    'sidebar': { title: 'Layout: Sidebar (Menu Lateral)', layout: 'docs/sidebar.html' },
    'footer': { title: 'Layout: Footer (Rodapé)', layout: 'docs/footer.html' },
    'recovery': { title: 'Layout: Recuperar Senha', layout: 'recuperar-senha.html' },
    'gestao-acessos': { title: 'Layout: Gestão de Acessos', layout: 'gestaoAcessos/gestao-acessos.html' },

    // Modelos (Templates)
    'admin-layout': { title: 'Template', layout: 'templates/admin-layout.html' },
};

function loadComponent(id) {
    const component = components[id];
    if (!component) return;

    // Update UI
    document.getElementById('page-title').innerText = component.title;
    document.getElementById('file-path').innerText = `Layout: ${component.layout}`;

    // Update active link
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.id === id) {
            link.classList.add('active');
        }
    });

    // Load in iframe
    const iframe = document.getElementById('component-preview');
    iframe.src = `./pages/${component.layout}`;

    // Re-initialize Lucide for shell (if icons were swapped)
    lucide.createIcons();
}

function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');

    // Sync with iframe
    const iframe = document.getElementById('component-preview');
    if (iframe && iframe.contentDocument) {
        if (isDark) {
            iframe.contentDocument.documentElement.classList.add('dark');
        } else {
            iframe.contentDocument.documentElement.classList.remove('dark');
        }
    }
}

// Initial load
function init() {
    try {
        loadComponent('login');
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }

        // Sync theme on first load
        const iframe = document.getElementById('component-preview');
        if (iframe) {
            iframe.onload = () => {
                if (document.documentElement.classList.contains('dark')) {
                    if (iframe.contentDocument && iframe.contentDocument.documentElement) {
                        iframe.contentDocument.documentElement.classList.add('dark');
                    }
                }
                // Ensure icons are created in iframe after load
                if (iframe.contentWindow && iframe.contentWindow.lucide) {
                    iframe.contentWindow.lucide.createIcons();
                }
            };
        }
    } catch (e) {
        console.error('Error initializing styleguide:', e);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

window.loadComponent = loadComponent;
window.toggleTheme = toggleTheme;
