document.addEventListener('DOMContentLoaded', () => {
  // Função principal que busca e preenche os dados do GitHub
    async function loadGitHubProfile() {
    // pega o elemento que mostra o username na página (ex: "@ogiansouza")
    const usernameEl = document.getElementById('username');

    // limpa espaços e remove '@' inicial caso exista
    let username = (usernameEl ? usernameEl.textContent : '').trim();
    if (username.startsWith('@')) username = username.slice(1);

    // fallback caso não exista username no DOM
    if (!username) {
        console.warn('Nenhum username encontrado no DOM — usando "octocat" como fallback.');
        username = 'octocat';
    }

    // monta a URL da API do GitHub (encodeURIComponent para segurança)
    const url = `https://api.github.com/users/${encodeURIComponent(username)}`;

    try {
      // faz a requisição HTTP (GET)
        const response = await fetch(url);

      // se o servidor respondeu com status diferente de 2xx, joga erro para o catch
        if (!response.ok) {
        throw new Error(`GitHub retornou ${response.status} ${response.statusText}`);
        }

      // transforma a resposta (JSON) em objeto JS
        const data = await response.json();

      // preenche os elementos do DOM usando os dados retornados
        document.getElementById('name').textContent = data.name || data.login || '—';
        document.getElementById('username').textContent = `@${data.login}`;
        document.getElementById('repos').textContent = data.public_repos ?? '0';
        document.getElementById('followers').textContent = data.followers ?? '0';
        document.getElementById('following').textContent = data.following ?? '0';

        const avatar = document.querySelector('.profile-avatar');
        if (avatar && data.avatar_url) avatar.src = data.avatar_url;

        const link = document.getElementById('link');
        if (link && data.html_url) {
        link.href = data.html_url;
        link.target = '_blank';   // abre em nova aba
        link.textContent = 'Ver no GitHub';
        }

    } catch (err) {
      // aqui pegamos erros de rede, JSON inválido, 404 do GitHub, etc.
        console.error('Erro ao buscar perfil no GitHub:', err);

      // podemos mostrar uma mensagem simples na UI
        document.getElementById('name').textContent = 'Usuário não encontrado';
        document.getElementById('repos').textContent = '-';
        document.getElementById('followers').textContent = '-';
        document.getElementById('following').textContent = '-';
        const avatar = document.querySelector('.profile-avatar');
        if (avatar) avatar.src = 'https://via.placeholder.com/180x180?text=No+avatar';
        const link = document.getElementById('link');
        if (link) {
        link.removeAttribute('href');
        link.textContent = 'Perfil indisponível';
        }
    }
    }

  // chama a função ao carregar a página
    loadGitHubProfile();
});
