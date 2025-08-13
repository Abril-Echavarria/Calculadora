const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

buttons.forEach(boton => {
    boton.addEventListener('click', () => {
        const valor = boton.textContent;
        if(valor === 'C'){
            display.textContent = '0';
        }else if (valor === '='){
            try{
                const resultado = eval(display.textContent.replace('÷', '/').replace('x', '*'));
                display.textContent = resultado;
            } catch {
                display.textContent = 'Error';
            }
        }else if (valor === '←'){
            display.textContent = display.textContent.slice(0, -1) || '0';
        } else {
            if (display.textContent === '0'){
                display.textContent = valor;
            } else {
                display.textContent += valor;
            }
        }
    });
});