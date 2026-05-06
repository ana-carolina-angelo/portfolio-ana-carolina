// Aguarda o carregamento do formulário para adicionar o evento de envio
document.getElementById('meuFormulario').addEventListener('submit', function(event) {
    // Impede o envio real para simular o comportamento exigido no manual
    event.preventDefault();

    // Captura os valores digitados pela Ana Carolina ou qualquer usuário
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;

    // Validação de campos obrigatórios
    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos antes de enviar.");
        return;
    }

    // Validação de formato de e-mail (Requisito: usuário@dominio.com)
    if (!email.includes("@") || !email.includes(".")) {
        alert("Por favor, insira um e-mail válido.");
        return;
    }

    // Exibe mensagem de confirmação de sucesso (Exigência do manual)
    alert("Obrigado pelo contato, " + nome + "! Sua mensagem foi enviada com sucesso.");
    
    // Limpa o formulário após a confirmação
    this.reset();
});