let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');
let string = "";

Array.from(buttons).forEach(button => {
    button.addEventListener('click', (e) => {
        const value = e.currentTarget.textContent.trim();

        if (value === '=') {
            try {
                string = String(eval(string));
                input.value = string;
            } catch (err) {
                string = "";
                input.value = "Error";
            }
            return; // <-- important: don't append '='
        }

        if (value === 'AC') {
            string = "";
            input.value = "";
            return;
        }

        if (value === 'DEL' || value === '⌫') {
            string = string.slice(0, -1);
            input.value = string;
            return;
        }

        string += value;
        input.value = string;
    });
});