const form = document.getElementById('userForm');
const fields = ['nome', 'cep', 'logradouro', 'bairro', 'cidade', 'estado'];

// 1. Restaurar dados do Web Storage ao carregar a página
window.addEventListener('load', () => {
    fields.forEach(field => {
        const savedValue = localStorage.getItem(field);
        if (savedValue) {
            document.getElementById(field).value = savedValue;
        }
    });
});

// 2. Salvar dados no Web Storage conforme o usuário digita
form.addEventListener('input', (e) => {
    localStorage.setItem(e.target.id, e.target.value);
});

// 3. Buscar CEP via Fetch API
const cepInput = document.getElementById('cep');

cepInput.addEventListener('blur', async () => {
    let cep = cepInput.value.replace(/\D/g, ''); // Remove caracteres não numéricos

    if (cep.length === 8) {
        try {
            const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const data = await response.json();

            if (data.erro) {
                alert("CEP não encontrado.");
                return;
            }

            // Preencher campos e salvar no localStorage
            document.getElementById('logradouro').value = data.logradouro;
            document.getElementById('bairro').value = data.bairro;
            document.getElementById('cidade').value = data.localidade;
            document.getElementById('estado').value = data.uf;

            // Atualizar localStorage com os novos dados da API
            localStorage.setItem('logradouro', data.logradouro);
            localStorage.setItem('bairro', data.bairro);
            localStorage.setItem('cidade', data.localidade);
            localStorage.setItem('estado', data.uf);

        } catch (error) {
            console.error("Erro ao buscar CEP:", error);
        }
    }
});

// 4. Limpar Storage ao enviar (opcional, para simular sucesso)
form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Cadastro realizado com sucesso!");
    localStorage.clear();
    form.reset();
});