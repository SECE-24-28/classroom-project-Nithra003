const button = document.querySelector('button');
    button.addEventListener('click', () => {
        const p = document.querySelector('p');
        p.textContent = 'Button Clicked!';
    });
    button();