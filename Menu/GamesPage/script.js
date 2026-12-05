const input = document.querySelector('input');
const games = document.querySelectorAll('#games img');

input.addEventListener('input', () => {
  const searchTerm = input.value.toLowerCase();
  games.forEach(game => {
    if (game.alt.toLowerCase().includes(searchTerm)) {
      game.style.display = 'block';
    } else {
      game.style.display = 'none';
    }
  });
});



document.querySelectorAll('#games a, .featured a').forEach(link => {
    const img = link.querySelector('img');

    if (img) {
        let title = img.alt.trim();

        
        if (!title) {
            title = img.src.split('/').pop()
                .split('.')[0]
                .replace(/[-_]/g, ' ');
        }

        
        title = title.replace(/\b\w/g, char => char.toUpperCase());

        link.dataset.title = title;
    }
});
