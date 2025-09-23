// Sistema de carrinho
let carrinho = [];
let coberturasEscolhidas = 0;
const MAX_COBERTURAS = 2;
let localizacaoUsuario = null;

// Função para adicionar item ao carrinho
function adicionarAoCarrinho(nome, preco, tipo) {
  // Verificar limite de coberturas
  if (tipo === 'cobertura') {
    if (coberturasEscolhidas >= MAX_COBERTURAS) {
      mostrarAviso('Você pode escolher no máximo 2 coberturas!');
      return false;
    }
    coberturasEscolhidas++;
  }

  const item = {
    id: Date.now() + Math.random(),
    nome: nome,
    preco: parseFloat(preco.replace('R$ ', '').replace(',', '.')),
    tipo: tipo
  };

  carrinho.push(item);
  atualizarCarrinho();
  return true;
}

// Função para remover item do carrinho
function removerDoCarrinho(id) {
  const item = carrinho.find(i => i.id === id);
  if (item && item.tipo === 'cobertura') {
    coberturasEscolhidas--;
  }
  
  carrinho = carrinho.filter(i => i.id !== id);
  atualizarCarrinho();
  atualizarLimiteCoberturas();
}

// Função para atualizar exibição do carrinho
function atualizarCarrinho() {
  const carrinhoItens = document.getElementById('carrinho-itens');
  const totalCarrinho = document.getElementById('total-carrinho');

  if (carrinho.length === 0) {
    carrinhoItens.innerHTML = '<p class="carrinho-vazio">Seu carrinho está vazio</p>';
    totalCarrinho.textContent = '0,00';
    return;
  }

  let html = '';
  let total = 0;

  carrinho.forEach(item => {
    html += `
      <div class="item-carrinho">
        <span>${item.nome}</span>
        <div>
          <span>R$ ${item.preco.toFixed(2).replace('.', ',')}</span>
          <button class="remover-item" onclick="removerDoCarrinho(${item.id})">×</button>
        </div>
      </div>
    `;
    total += item.preco;
  });

  carrinhoItens.innerHTML = html;
  totalCarrinho.textContent = total.toFixed(2).replace('.', ',');
}

// Função para mostrar aviso
function mostrarAviso(mensagem) {
  // Remove aviso anterior se existir
  const avisoAnterior = document.querySelector('.aviso-limite');
  if (avisoAnterior) {
    avisoAnterior.remove();
  }

  const aviso = document.createElement('div');
  aviso.className = 'aviso-limite';
  aviso.textContent = mensagem;
  
  const coberturas = document.querySelector('.coberturas');
  coberturas.parentNode.insertBefore(aviso, coberturas);

  setTimeout(() => {
    aviso.remove();
  }, 3000);
}

// Função para atualizar limite de coberturas
function atualizarLimiteCoberturas() {
  const coberturaValores = document.querySelectorAll('.cobertura-valor');
  
  coberturaValores.forEach(valor => {
    const item = valor.closest('.cobertura-item');
    if (coberturasEscolhidas >= MAX_COBERTURAS && !valor.classList.contains('selecionado')) {
      item.classList.add('cobertura-limite');
    } else {
      item.classList.remove('cobertura-limite');
    }
  });
}

// Event listeners para seleção de itens
document.addEventListener('DOMContentLoaded', function() {
  // Bebidas (tamanhos)
  const valoresT = document.querySelectorAll('.valort');
  valoresT.forEach(valor => {
    valor.addEventListener('click', function() {
      // Remove seleção anterior de bebidas
      valoresT.forEach(v => v.classList.remove('selecionado'));
      
      this.classList.add('selecionado');
      
      const tamanho = this.previousElementSibling.textContent;
      const preco = this.textContent;
      
      // Remove bebidas anteriores do carrinho
      carrinho = carrinho.filter(item => item.tipo !== 'bebida');
      
      adicionarAoCarrinho(`Guaraná ${tamanho}`, preco, 'bebida');
    });
  });

  // Coberturas
  const coberturaValores = document.querySelectorAll('.cobertura-valor');
  coberturaValores.forEach(valor => {
    valor.addEventListener('click', function() {
      if (this.classList.contains('selecionado')) {
        // Remover cobertura
        this.classList.remove('selecionado');
        const nome = this.previousElementSibling.textContent;
        const itemCarrinho = carrinho.find(item => item.nome === nome && item.tipo === 'cobertura');
        if (itemCarrinho) {
          removerDoCarrinho(itemCarrinho.id);
        }
      } else {
        // Adicionar cobertura
        const nome = this.previousElementSibling.textContent;
        const preco = this.textContent;
        
        if (adicionarAoCarrinho(nome, preco, 'cobertura')) {
          this.classList.add('selecionado');
          atualizarLimiteCoberturas();
        }
      }
    });
  });

  // Acompanhamentos
  const acompanhamentosValores = document.querySelectorAll('.acompanhamentosvalor');
  acompanhamentosValores.forEach(valor => {
    valor.addEventListener('click', function() {
      if (this.classList.contains('selecionado')) {
        // Remover acompanhamento
        this.classList.remove('selecionado');
        const nome = this.previousElementSibling.textContent;
        const itemCarrinho = carrinho.find(item => item.nome === nome && item.tipo === 'acompanhamento');
        if (itemCarrinho) {
          removerDoCarrinho(itemCarrinho.id);
        }
      } else {
        // Adicionar acompanhamento
        const nome = this.previousElementSibling.textContent;
        const preco = this.textContent;
        
        adicionarAoCarrinho(nome, preco, 'acompanhamento');
        this.classList.add('selecionado');
      }
    });
  });

  // Combos
  const precosCombo = document.querySelectorAll('.preco h1');
  precosCombo.forEach(preco => {
    preco.addEventListener('click', function() {
      // Remove seleção anterior de combos
      precosCombo.forEach(p => p.classList.remove('selecionado'));
      
      this.classList.add('selecionado');
      
      const combo = this.closest('.combo1');
      const nomeCombo = combo.querySelector('.nomecombo h1').textContent;
      const descCombo = combo.querySelector('.nomecombo p').textContent;
      const tamanho = this.nextElementSibling.textContent;
      const precoTexto = this.textContent;
      
      // Remove combos anteriores do carrinho
      carrinho = carrinho.filter(item => item.tipo !== 'combo');
      
      adicionarAoCarrinho(`${nomeCombo} (${descCombo}) - ${tamanho}`, precoTexto, 'combo');
    });
  });

  // Limpar carrinho
  document.getElementById('limpar-carrinho').addEventListener('click', function() {
    carrinho = [];
    coberturasEscolhidas = 0;
    atualizarCarrinho();
    
    // Remove todas as seleções
    document.querySelectorAll('.selecionado').forEach(item => {
      item.classList.remove('selecionado');
    });
    
    atualizarLimiteCoberturas();
  });

  // Finalizar pedido
  document.querySelector('.botao-enviar').addEventListener('click', function() {
    if (carrinho.length === 0) {
      alert('Adicione itens ao carrinho antes de finalizar o pedido!');
      return;
    }

    // Abrir modal de localização
    document.getElementById('modal-localizacao').style.display = 'block';
  });

  // Modal de localização
  const modal = document.getElementById('modal-localizacao');
  const closeBtn = document.querySelector('.close');

  closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
  });

  window.addEventListener('click', function(event) {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  });

  // Usar GPS
  document.getElementById('usar-gps').addEventListener('click', function() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        function(position) {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          
          // Usar API de geocoding reverso para obter endereço
          fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=pt`)
            .then(response => response.json())
            .then(data => {
              localizacaoUsuario = {
                endereco: data.locality + ', ' + data.city + ', ' + data.principalSubdivision,
                coordenadas: `${lat},${lng}`
              };
              
              document.getElementById('endereco-texto').textContent = localizacaoUsuario.endereco;
              document.getElementById('localizacao-selecionada').style.display = 'block';
            })
            .catch(error => {
              console.error('Erro ao obter endereço:', error);
              alert('Erro ao obter seu endereço. Tente inserir manualmente.');
            });
        },
        function(error) {
          alert('Erro ao acessar sua localização. Tente inserir o endereço manualmente.');
        }
      );
    } else {
      alert('Geolocalização não é suportada neste navegador.');
    }
  });

  // Escolher no mapa
  document.getElementById('escolher-mapa').addEventListener('click', function() {
    const url = 'https://www.google.com/maps/@-9.017733,-42.696626,15z';
    window.open(url, '_blank');
    alert('Após escolher sua localização no Google Maps, copie o endereço e cole no campo abaixo.');
  });

  // Confirmar endereço manual
  document.getElementById('confirmar-endereco').addEventListener('click', function() {
    const endereco = document.getElementById('endereco-input').value.trim();
    
    if (endereco) {
      localizacaoUsuario = {
        endereco: endereco,
        coordenadas: null
      };
      
      document.getElementById('endereco-texto').textContent = endereco;
      document.getElementById('localizacao-selecionada').style.display = 'block';
    } else {
      alert('Por favor, digite seu endereço completo.');
    }
  });

  // Finalizar pedido via WhatsApp
  document.getElementById('finalizar-pedido').addEventListener('click', function() {
    if (!localizacaoUsuario) {
      alert('Por favor, confirme sua localização primeiro.');
      return;
    }

    // Montar mensagem do pedido
    let mensagem = '🛒 *NOVO PEDIDO - DS GUARANÁ DA AMAZÔNIA*\n\n';
    
    // Itens do carrinho
    mensagem += '*ITENS DO PEDIDO:*\n';
    carrinho.forEach(item => {
      mensagem += `• ${item.nome} - R$ ${item.preco.toFixed(2).replace('.', ',')}\n`;
    });
    
    // Total
    const total = carrinho.reduce((sum, item) => sum + item.preco, 0);
    mensagem += `\n*TOTAL: R$ ${total.toFixed(2).replace('.', ',')}*\n\n`;
    
    // Localização
    mensagem += '*ENDEREÇO DE ENTREGA:*\n';
    mensagem += `📍 ${localizacaoUsuario.endereco}\n`;
    
    if (localizacaoUsuario.coordenadas) {
      mensagem += `🗺️ https://maps.google.com/?q=${localizacaoUsuario.coordenadas}\n`;
    }
    
    mensagem += '\n_Pedido realizado através do site_';

    // Enviar para WhatsApp
    const numeroWhatsApp = '5589981029890';
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
    
    window.open(urlWhatsApp, '_blank');
    
    // Limpar carrinho e fechar modal
    setTimeout(() => {
      document.getElementById('limpar-carrinho').click();
      modal.style.display = 'none';
      localizacaoUsuario = null;
      document.getElementById('localizacao-selecionada').style.display = 'none';
      document.getElementById('endereco-input').value = '';
      alert('Pedido enviado! Aguarde o contato via WhatsApp.');
    }, 1000);
  });
});