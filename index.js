// Elementos principais
const sidebar = document.querySelector('.sidebar');
const toggleButton = document.querySelector('.toggle-btn');
const scrollBtn = document.getElementById("scrollBtn");

// Alternar barra lateral
function toggleSidebar() {
    sidebar.classList.toggle('expanded');
    const isExpanded = sidebar.classList.contains('expanded');

    // Ajustar delay nas transições
    document.querySelectorAll('.icon-label').forEach((label, index) => {
        label.style.transitionDelay = isExpanded
            ? `${index * 0.1}s`
            : `${(index + 1) * 0.1}s`;
    });

    // Fechar listas se recolher a barra
    if (!isExpanded) closeAllLists();
}

// Alternar visibilidade das listas
function toggleList(type) {
    const currentList = document.querySelector('.list.show');
    const newList = document.getElementById(`${type}-list`);
    const newButtonContainer = newList.closest('.icon-container');

    if (currentList === newList) {
        closeList(currentList);
        return;
    }

    if (currentList) {
        const currentButtonContainer = currentList.closest('.icon-container');
        closeList(currentList);
        currentList.addEventListener(
            'transitionend',
            () => {
                moveButtonUp(currentButtonContainer, newButtonContainer);
                openList(newList);
            },
            { once: true }
        );
    } else {
        openList(newList);
    }
}

// Animação de botão ao abrir lista
function moveButtonUp(current, target) {
    target.classList.add('moving');
    setTimeout(
        'transitioned',
        () => target.classList.remove('moving'), 300);
}

// Abrir lista
function openList(list) {
    list.style.display = 'flex';
    requestAnimationFrame(() => list.classList.add('show'));
}

// Fechar lista
function closeList(list) {
    list.classList.remove('show');
    list.addEventListener(
        'transitionend',
        () => (list.style.display = 'none'),
        { once: true }
    );
}

// Fechar todas as listas
function closeAllLists() {
    const lists = document.querySelectorAll('.list.show');
    lists.forEach(closeList);
}

// Tornar botões acessíveis via teclado
function addKeyboardAccessibility() {
    document.querySelectorAll('.icon, .list button').forEach(button => {
        button.addEventListener('keydown', event => {
            if (event.key === 'Enter') button.click();
        });
    });
}

// Fechar sidebar ao clicar fora
document.addEventListener('click', event => {
    if (!sidebar.contains(event.target) && !toggleButton.contains(event.target)) {
        sidebar.classList.remove('expanded');
        closeAllLists();
    }
});

// Mostrar ou esconder botão de rolagem
window.onscroll = function () {
    scrollBtn.style.display = window.scrollY > 20 ? "block" : "none";
};

// Rolagem suave para o topo
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Eventos principais
toggleButton.addEventListener('click', toggleSidebar);
document.getElementById('nativas-btn').addEventListener('click', () => {
    toggleList('nativas');
    updateHeaderTitle('nativas');
});
document.getElementById('invasoras-btn').addEventListener('click', () => {
    toggleList('invasoras');
    updateHeaderTitle('invasoras');
});
scrollBtn.addEventListener('click', scrollToTop);

// Ativar acessibilidade
addKeyboardAccessibility();

//direciona para paginas das plantas
document.getElementById('Araucaria').addEventListener('click', () => {
    window.location.href = 'paginas/Araucaria.html';
});
document.getElementById('Petunia').addEventListener('click', () => {
    window.location.href = 'paginas/Petunia.html';
});
document.getElementById('IrisDaPraia').addEventListener('click', () => {
    window.location.href = 'paginas/IrisDaPraia.html';
});
document.getElementById('JasmimBrasileiro').addEventListener('click', () => {
    window.location.href = 'paginas/JasmimBrasileiro.html';
});
document.getElementById('CostelaDeAdao').addEventListener('click', () => {
    window.location.href = 'paginas/CostelaDeAdao.html';
});
document.getElementById('LirioDaPaz').addEventListener('click', () => {
    window.location.href = 'paginas/LirioDaPaz.html';
});
document.getElementById('DracenaVermelha').addEventListener('click', () => {
    window.location.href = 'paginas/DracenaVermelha.html';
});
document.getElementById('FolhaDaFortuna').addEventListener('click', () => {
    window.location.href = 'paginas/FolhaDaFortuna.html';
});
document.getElementById('Pessegueiro').addEventListener('click', () => {
    window.location.href = 'paginas/Pessegueiro.html';
});
document.getElementById('CristaDeGalo').addEventListener('click', () => {
    window.location.href = 'paginas/CristaDeGalo.html';
});
document.getElementById('CancaoDaIndia').addEventListener('click', () => {
    window.location.href = 'paginas/CancaoDaIndia.html';
});
document.getElementById('FigueiraDeJardim').addEventListener('click', () => {
    window.location.href = 'paginas/FigueiraDeJardim.html';
});
document.getElementById('SamambaiaAmericana').addEventListener('click', () => {
    window.location.href = 'paginas/samambaia.html';
});
document.getElementById('Manjeircao').addEventListener('click', () => {
    window.location.href = 'paginas/Manjeircao.html';
});
document.getElementById('RaboDeBurro').addEventListener('click', () => {
    window.location.href = 'paginas/RaboDeBurro.html';
});
document.getElementById('PinheiroDeBuda').addEventListener('click', () => {
    window.location.href = 'paginas/PinheiroDeBuda.html';
});
document.getElementById('OrelhaDeElefante').addEventListener('click', () => {
    window.location.href = 'paginas/OrelhaDeElefante.html';
});
document.getElementById('SaguDeJardim').addEventListener('click', () => {
    window.location.href = 'paginas/SaguDeJardim.html';
});

//Balões do mapa
document.addEventListener("DOMContentLoaded", function () {
    const tooltip = document.createElement("div");
    tooltip.className = "tooltip";
    document.body.appendChild(tooltip);

    const areas = document.querySelectorAll("area[data-tooltip]");
    areas.forEach(area => {
        area.addEventListener("mouseenter", (e) => {
            tooltip.textContent = area.getAttribute("data-tooltip"); // Define o texto
            tooltip.style.opacity = 1; // Torna visível
        });

        area.addEventListener("mousemove", (e) => {
            const mouseX = e.pageX + 10; // Posição horizontal do cursor + deslocamento
            const mouseY = e.pageY + 10; // Posição vertical do cursor + deslocamento
            tooltip.style.left = `${mouseX}px`;
            tooltip.style.top = `${mouseY}px`;
        });

        area.addEventListener("mouseleave", () => {
            tooltip.style.opacity = 0; // Oculta o tooltip
        });
    });
});

function resizeMap() {
    const image = document.querySelector("#mapa-img");
    const areas = document.querySelectorAll("area");

    // Pegamos o tamanho NATIVO da imagem
    const originalWidth = image.naturalWidth;
    const originalHeight = image.naturalHeight;

    // Pegamos o tamanho VISÍVEL da imagem na tela
    const newWidth = image.clientWidth;
    const newHeight = image.clientHeight;

    // Calculamos o fator de escala correto
    const scaleX = newWidth / originalWidth;
    const scaleY = newHeight / originalHeight;

    areas.forEach(area => {
        let coords = area.dataset.originalCoords.split(",").map(Number);
        let newCoords = coords.map((coord, index) =>
            index % 2 === 0 ? Math.round(coord * scaleX) : Math.round(coord * scaleY)
        );
        area.coords = newCoords.join(",");
    });
}

// 🔹 **Salvar coordenadas originais antes de redimensionar**
document.addEventListener("DOMContentLoaded", function () {
    const image = document.querySelector("#mapa-img");

    // Espera a imagem carregar antes de capturar as coordenadas
    image.onload = function () {
        document.querySelectorAll("area").forEach(area => {
            area.dataset.originalCoords = area.coords; // Armazena as coordenadas originais
        });
        resizeMap(); // Ajusta as coordenadas pela primeira vez
    };
});

// 🔹 **Redimensionar sempre que a tela for ajustada**
window.addEventListener("resize", resizeMap);
