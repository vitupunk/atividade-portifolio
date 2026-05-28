// Aguarda o documento ser totalmente carregado
document.addEventListener("DOMContentLoaded", () => {
    
    // Seleciona todos os links do menu que começam com '#'
    const linksInternos = document.querySelectorAll('nav a[href^="#"]');

    // Adiciona o evento de clique em cada link
    linksInternos.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Previne o comportamento padrão (pulo brusco)

            // Pega o ID da seção que o link aponta
            const id = this.getAttribute('href');
            const secaoAlvo = document.querySelector(id);

            // Faz a rolagem suave até a seção
            if (secaoAlvo) {
                secaoAlvo.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});