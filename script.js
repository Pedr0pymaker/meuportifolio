function openTab(evt, tabName) {
    // Esconder todos os conteúdos das abas
    const tabContent = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabContent.length; i++) {
        tabContent[i].style.display = "none";
    }

    // Remover a classe 'active' de todos os links
    const tabLinks = document.getElementsByClassName("tab-link");
    for (let i = 0; i < tabLinks.length; i++) {
        tabLinks[i].className = tabLinks[i].className.replace(" active", "");
    }

    // Mostrar a aba atual e adicionar classe 'active' ao botão clicado
    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.className += " active";
}

function copyToClipboard(text, element) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = element.querySelector('strong').innerText;
        element.querySelector('strong').innerText = "Copiado! ✅";
        element.style.borderColor = "#64ffda";
        
        setTimeout(() => {
            element.querySelector('strong').innerText = originalText;
            element.style.borderColor = "rgba(100, 255, 218, 0.2)";
        }, 2000);
    });
}

const form = document.getElementById("fast-contact");

async function handleSubmit(event) {
    event.preventDefault(); // Impede o recarregamento da página
    const status = document.querySelector(".btn-send");
    const data = new FormData(event.target);

    // Muda o texto do botão enquanto envia
    status.innerHTML = "Enviando... ⏳";

    fetch(event.target.action, {
        method: form.method,
        body: data,
        headers: {
            'Accept': 'application/json'
        }
    }).then(response => {
        if (response.ok) {
            status.innerHTML = "Mensagem Enviada! ✅";
            status.style.backgroundColor = "#64ffda";
            status.style.color = "#0a192f";
            form.reset(); // Limpa o formulário
            
            setTimeout(() => {
                status.innerHTML = "Enviar Mensagem ⚡";
                status.style.backgroundColor = "transparent";
                status.style.color = "#64ffda";
            }, 5000);
        } else {
            status.innerHTML = "Ops! Erro ao enviar. ❌";
        }
    }).catch(error => {
        status.innerHTML = "Erro de conexão. ❌";
    });
}

form.addEventListener("submit", handleSubmit);