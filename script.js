// Inicializa EmailJS (não precisa fazer no HTML)
emailjs.init('ICtvNs1n8u6wNwxBQ');

// Seleciona bebidas, acompanhamentos e cada H1 de preço do combo
const itensComPreco = document.querySelectorAll(
  '.valort, .acompanhamentosvalor, .preco h1'
);

itensComPreco.forEach(item => {
  item.addEventListener('click', () => {
    // Adiciona/remover classe apenas no H1 clicado
    item.classList.toggle('selecionado');
  });
});

// Botão enviar pedido
const botaoEnviar = document.querySelector('.botao-enviar');

botaoEnviar.addEventListener('click', () => {
  const selecionados = document.querySelectorAll('.selecionado');

  if (selecionados.length === 0) {
    alert('Selecione pelo menos um item antes de enviar!');
    return;
  }

  // Cria lista de itens selecionados
  const listaItens = Array.from(selecionados).map(i => {
    // Se for combo (H1 dentro de .preco)
    if (i.closest('.combo1')) {
      const combo = i.closest('.combo1');
      const nome = combo.querySelector('.nomecombo h1').innerText;
      const desc = combo.querySelector('.nomecombo p').innerText;
      const preco = i.innerText;
      const tamanho = i.nextElementSibling ? i.nextElementSibling.innerText : '';
      return `${nome} (${desc}) - ${preco} ${tamanho}`;
    }
    // Se for bebida ou acompanhamento
    return i.innerText;
  }).join(', ');

  // Envia o pedido pelo EmailJS
  emailjs.send("service_9edtskr", "template_9o67lac", {
    name: "Cliente DS",  // pode pegar de um input se quiser
    title: listaItens
  })
  .then(() => {
    alert("Pedido enviado com sucesso!");
    // Limpa seleção
    selecionados.forEach(i => i.classList.remove('selecionado'));
  })
  .catch((err) => {
    console.error("Erro detalhado do EmailJS:", err);
    alert("Erro ao enviar pedido. Veja o console para detalhes.");
  });
});
