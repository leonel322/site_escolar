lucide.createIcons();

        // Função para tornar a sidebar interativa
        function setActive(element) {
            // Remove a classe 'active' de todos os itens
            const items = document.querySelectorAll('.sidebar-item');
            items.forEach(item => {
                item.classList.remove('active');
                item.classList.add('text-gray-600');
                
                // Reinicia os ícones para a cor padrão (se não estiverem em svg direto, o css trata disso)
            });

            // Adiciona a classe 'active' ao item clicado
            element.classList.add('active');
            element.classList.remove('text-gray-600');
        }
