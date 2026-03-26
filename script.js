/* ==========================================
   FUNCIONALIDADE DARK MODE / LIGHT MODE
   ========================================== */

// Seleciona o botão de alternar tema
const themeToggle = document.getElementById('theme-toggle'); // Elemento do botão para alternar tema
const html = document.documentElement; // Elemento raiz da página
const themeIcon = document.querySelector('.theme-icon'); // Ícone do botão de alternância

// Verifica se o navegador suporta preferência de tema do sistema
const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches; // Detecta preferência do SO

// Define o tema inicial baseado na preferência salva ou na preferência do sistema
const savedTheme = localStorage.getItem('theme'); // Obtém tema salvo no localStorage
const initialTheme = savedTheme || (prefersDarkMode ? 'dark' : 'light'); // Define tema inicial

// Aplica o tema inicial ao carregar a página
applyTheme(initialTheme); // Aplica o tema inicial

// Adiciona evento de clique ao botão de alternância
themeToggle.addEventListener('click', toggleTheme); // Alternar tema ao clicar no botão

// Função para aplicar o tema
function applyTheme(theme) {
    if (theme === 'dark') {
        html.classList.add('dark-mode'); // Adiciona classe dark-mode ao HTML
        themeIcon.textContent = '☀️'; // Muda ícone para sol (light mode)
        localStorage.setItem('theme', 'dark'); // Salva preferência de dark mode
    } else {
        html.classList.remove('dark-mode'); // Remove classe dark-mode do HTML
        themeIcon.textContent = '🌙'; // Muda ícone para lua (dark mode)
        localStorage.setItem('theme', 'light'); // Salva preferência de light mode
    }
}

// Função para alternar entre dark e light mode
function toggleTheme() {
    const currentTheme = html.classList.contains('dark-mode') ? 'dark' : 'light'; // Obtém tema atual
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark'; // Define novo tema
    applyTheme(newTheme); // Aplica o novo tema
}

// Detecta mudança na preferência de tema do sistema (opcional)
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    // Se não há tema salvo, respeita mudança de preferência do sistema
    if (!localStorage.getItem('theme')) {
        const newTheme = e.matches ? 'dark' : 'light'; // Novo tema baseado na mudança do sistema
        applyTheme(newTheme); // Aplica o novo tema
    }
});
