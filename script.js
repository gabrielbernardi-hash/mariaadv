document.getElementById('formContato').addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    const numeroWhatsApp = "5543991522331"; // Use DDI + DDD + número (sem espaços ou símbolos)

    const texto = `
    Olá, gostaria de entrar em contato com o escritório.

    Nome: ${nome}
    Telefone: ${telefone}

    Mensagem:
    ${mensagem}
        `;

    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank');
});

document.getElementById("mascote-whats").addEventListener("click", function () {
    const telefone = "5543991701625"; // DDI + DDD + número
    const mensagem = encodeURIComponent("Olá! Gostaria de mais informações.");
    window.open(`https://wa.me/${telefone}?text=${mensagem}`, "_blank");
});