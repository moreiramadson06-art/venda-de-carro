// Filtro de Veículos (Carros e Motos)
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class de todos os botões
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        productCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filterValue === 'all' || category === filterValue) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Manipulação do Modal de Finalizar Compra
const modal = document.getElementById('checkoutModal');
const closeModal = document.querySelector('.close-modal');
const modalItemDetails = document.getElementById('modalItemDetails');

let veiculoSelecionado = '';

function finalizarCompra(nomeVeiculo, precoVeiculo) {
    veiculoSelecionado = `${nomeVeiculo} - R$ ${precoVeiculo}`;
    modalItemDetails.innerHTML = `Você está adquirindo: <strong>${nomeVeiculo}</strong> por <strong>R$ ${precoVeiculo}</strong>`;
    modal.style.display = 'flex';
}

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Ação do Formulário de Checkout simulado
function enviarPedido(event) {
    event.preventDefault();
    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;

    alert(`Parabéns, ${nome}! Seu pedido do veículo (${veiculoSelecionado}) foi registrado com sucesso. Entraremos em contato via WhatsApp (${telefone}).`);
    
    modal.style.display = 'none';
    document.getElementById('checkoutForm').reset();
}