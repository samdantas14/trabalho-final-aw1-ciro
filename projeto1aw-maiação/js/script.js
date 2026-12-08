document.addEventListener('DOMContentLoaded', () => {
  const botaoMenu = document.querySelector('.botao-menu');
  const menuNavegacao = document.querySelector('.links-navegacao');

  if (botaoMenu && menuNavegacao) {
    botaoMenu.addEventListener('click', (evento) => {
      evento.stopPropagation();
      const menuAberto = menuNavegacao.classList.toggle('aberto');
      botaoMenu.setAttribute('aria-expanded', String(menuAberto));
    });

    document.addEventListener('click', (evento) => {
      if (!menuNavegacao.contains(evento.target) && !botaoMenu.contains(evento.target)) {
        menuNavegacao.classList.remove('aberto');
        botaoMenu.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const formulario = document.querySelector('#form-contato');
  if (!formulario) return;

  const botaoLimpar = document.querySelector('#limpar-formulario');
  const statusFormulario = document.querySelector('#status-formulario');

  botaoLimpar.addEventListener('click', (evento) => {
    evento.preventDefault();
    if (confirm('Deseja limpar todos os dados do formulário?')) {
      formulario.reset();
      document.querySelectorAll('.mensagem-erro').forEach((mensagemErro) => {
        mensagemErro.textContent = '';
      });
      statusFormulario.classList.remove('ativo', 'pulsar');
      statusFormulario.textContent = '';
    }
  });

  const definirErro = (campo, mensagem) => {
    campo.classList.add('campo-invalido');
    const elementoErro = document.querySelector(`#erro-${campo.id}`);
    if (elementoErro) elementoErro.textContent = mensagem;
  };

  const limparErro = (campo) => {
    campo.classList.remove('campo-invalido');
    const elementoErro = document.querySelector(`#erro-${campo.id}`);
    if (elementoErro) elementoErro.textContent = '';
  };

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    let formularioValido = true;
    const nome = document.querySelector('#nome');
    const email = document.querySelector('#email');
    const telefone = document.querySelector('#telefone');
    const assunto = document.querySelector('#assunto');
    const mensagem = document.querySelector('#mensagem');
    const autorizacao = document.querySelector('#autorizacao');

    [nome, email, telefone, assunto, mensagem].forEach(limparErro);
    limparErro(autorizacao);

    if (nome.value.trim().length < 3) { definirErro(nome, 'Informe um nome com pelo menos 3 caracteres.'); formularioValido = false; }
    if (!email.validity.valid || email.value.trim() === '') { definirErro(email, 'Informe um e-mail válido.'); formularioValido = false; }
    const telefoneNumeros = telefone.value.replace(/\D/g, '');
    if (telefoneNumeros.length < 10) { definirErro(telefone, 'Informe um telefone com DDD e número válidos.'); formularioValido = false; }
    if (assunto.value === '') { definirErro(assunto, 'Selecione um assunto.'); formularioValido = false; }

    if (mensagem.value.trim().length < 10) { definirErro(mensagem, 'Escreva uma mensagem com pelo menos 10 caracteres.'); formularioValido = false; }
    if (!autorizacao.checked) { definirErro(autorizacao, 'É necessário autorizar o contato.'); formularioValido = false; }

    statusFormulario.classList.remove('pulsar');
    if (!formularioValido) {
      statusFormulario.textContent = 'Confira os campos destacados e tente novamente.';
      statusFormulario.classList.add('ativo');
      statusFormulario.style.color = 'var(--erro)';
      statusFormulario.style.background = '#f8eaea';
      formulario.querySelector('.campo-invalido')?.focus();
      return;
    }

    statusFormulario.style.color = 'var(--sucesso)';
    statusFormulario.style.background = '#e8f2ea';
    statusFormulario.textContent = `Mensagem enviada com sucesso, ${nome.value.trim()}!`;
    statusFormulario.classList.add('ativo');

    void statusFormulario.offsetWidth;
    statusFormulario.classList.add('pulsar');
  });
});
