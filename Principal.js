const menuHamburguer = document.getElementById('menu-hamburguer');
const navMenu = document.getElementById('nav-menu');

menuHamburguer.addEventListener('click', () => {
    menuHamburguer.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-menu li a').forEach(link => {
    link.addEventListener('click', () => {
        menuHamburguer.classList.remove('active');
        navMenu.classList.remove('active');
    });
});


// Dados de exemplo para pesquisa
const dados = [
    { titulo: "JavaScript", descricao: "Linguagem de programação para web" },
    { titulo: "HTML", descricao: "Linguagem de marcação para estrutura" },
    { titulo: "CSS", descricao: "Linguagem de estilização" },
    { titulo: "React", descricao: "Biblioteca JavaScript para interfaces" },
    { titulo: "Python", descricao: "Linguagem versátil e poderosa" },
    { titulo: "Banco de Dados", descricao: "Sistema de armazenamento de dados" },
    { titulo: "API", descricao: "Interface de programação de aplicações" },
    { titulo: "Frontend", descricao: "Desenvolvimento do lado do cliente" },
    { titulo: "Backend", descricao: "Desenvolvimento do lado do servidor" }
];

// Função de pesquisa
function pesquisar(termo) {
    const termoLower = termo.toLowerCase();
    return dados.filter(item => 
        item.titulo.toLowerCase().includes(termoLower) || 
        item.descricao.toLowerCase().includes(termoLower)
    );
}

// Função para exibir resultados
function exibirResultados(resultados) {
    const resultsDiv = document.getElementById('results');
    
    if (resultados.length === 0) {
        resultsDiv.innerHTML = '<div class="no-results">🔍 Nenhum resultado encontrado</div>';
        return;
    }
    
    resultsDiv.innerHTML = resultados.map(resultado => `
        <div class="result-item">
            <h3>${resultado.titulo}</h3>
            <p>${resultado.descricao}</p>
        </div>
    `).join('');
}

// Função principal de busca
function realizarBusca() {
    const searchTerm = document.getElementById('searchInput').value;
    
    if (searchTerm.trim() === '') {
        exibirResultados([]);
        return;
    }
    
    const resultados = pesquisar(searchTerm);
    exibirResultados(resultados);
}

// Event Listeners
document.getElementById('searchButton').addEventListener('click', realizarBusca);
document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        realizarBusca();
    }
});

// Pesquisa em tempo real (opcional)
document.getElementById('searchInput').addEventListener('input', function(e) {
    if (e.target.value === '') {
        exibirResultados([]);
    }
});

// Exibir dados iniciais
exibirResultados([]);