// Lista com os dados dos 4 animais
const listaPets = [
    {
        nome: "Thor",
        idade: "2 anos",
        frase: "Brincalhão, muito dócil e adora correr no parque. Já está vacinado e castrado.",
        imagem: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=500&q=80"
    },
    {
        nome: "Mia",
        idade: "1 ano e meio",
        frase: "Gatinha calma e carinhosa. Ama tirar cochilos no sofá e se dá bem com outros gatos.",
        imagem: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=500&q=80"
    },
    {
        nome: "Bolinha",
        idade: "8 meses",
        frase: "Cheio de energia e muito companheiro. Procura uma família que goste de passear.",
        imagem: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=500&q=80"
    },
    {
        nome: "Luna",
        idade: "3 anos",
        frase: "Muito tranquila, educada e amorosa. Ideal para apartamento e adora receber carinho.",
        imagem: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=500&q=80"
    }
];

// Guarda qual pet está aparecendo no destaque no momento
let petAtual = listaPets[0];

// Função chamada ao clicar em "Ver Detalhes"
function selecionarPet(indice) {
    petAtual = listaPets[indice];

    // Atualiza os elementos do HTML com os dados do pet escolhido
    document.getElementById("foto-destaque").src = petAtual.imagem;
    document.getElementById("nome-destaque").innerText = petAtual.nome;
    document.getElementById("idade-destaque").innerText = petAtual.idade;
    document.getElementById("frase-destaque").innerText = petAtual.frase;

    // Limpa a mensagem de adoção anterior caso o usuário troque de pet
    document.getElementById("mensagem-adocao").innerText = "";
}

// Função chamada ao clicar em "Quero Adotar"
function adotarPet() {
    const campoMensagem = document.getElementById("mensagem-adocao");
    campoMensagem.innerText = "Que legal! Seu interesse em adotar o(a) " + petAtual.nome + " foi registrado. Entraremos em contato!";
}