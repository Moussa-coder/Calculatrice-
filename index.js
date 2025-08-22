        document.addEventListener('DOMContentLoaded', function() {
            const ecran = document.querySelector('.ecran');
            const touches = document.querySelectorAll('.bouton');
            let currentInput = '0';
            let previousInput = '';
            let operation = null;
            let shouldResetScreen = false;

            // Mettre à jour l'écran
            function updateScreen() {
                ecran.textContent = currentInput;
            }

            // Ajouter un chiffre
            function appendNumber(number) {
                if (currentInput === '0' || shouldResetScreen) {
                    currentInput = number;
                    shouldResetScreen = false;
                } else {
                    currentInput += number;
                }
            }

            // Ajouter une décimale
            function addDecimal() {
                if (shouldResetScreen) {
                    currentInput = '0.';
                    shouldResetScreen = false;
                    return;
                }
                
                if (!currentInput.includes('.')) {
                    currentInput += '.';
                }
            }

            // Gérer les opérations
            function handleOperation(op) {
                if (operation !== null) calculate();
                previousInput = currentInput;
                operation = op;
                shouldResetScreen = true;
            }

            // Calculer le résultat
            function calculate() {
                let computation;
                const prev = parseFloat(previousInput);
                const current = parseFloat(currentInput);
                
                if (isNaN(prev) || isNaN(current)) return;
                
                switch (operation) {
                    case '+':
                        computation = prev + current;
                        break;
                    case '-':
                        computation = prev - current;
                        break;
                    case '×':
                        computation = prev * current;
                        break;
                    case '/':
                        if (current === 0) {
                            computation = 'Erreur';
                        } else {
                            computation = prev / current;
                        }
                        break;
                    default:
                        return;
                }
                
                currentInput = computation.toString();
                operation = null;
                previousInput = '';
            }

            // Effacer l'écran
            function clearScreen() {
                currentInput = '0';
                previousInput = '';
                operation = null;
            }

            // Gérer les clics sur les boutons
            touches.forEach(touche => {
                touche.addEventListener('click', () => {
                    const key = touche.getAttribute('data-key');
                    
                    if (touche.textContent >= '0' && touche.textContent <= '9') {
                        appendNumber(touche.textContent);
                    } else if (touche.textContent === '.') {
                        addDecimal();
                    } else if (touche.textContent === 'C') {
                        clearScreen();
                    } else if (touche.textContent === '=') {
                        calculate();
                    } else {
                        handleOperation(touche.textContent);
                    }
                    
                    updateScreen();
                });
            });

            // Gérer les entrées au clavier
            document.addEventListener('keydown', event => {
                if (event.key >= '0' && event.key <= '9') {
                    appendNumber(event.key);
                } else if (event.key === '.') {
                    addDecimal();
                } else if (event.key === 'Enter' || event.key === '=') {
                    event.preventDefault();
                    calculate();
                } else if (event.key === 'Escape' || event.key === 'Delete') {
                    clearScreen();
                } else if (event.key === '+' || event.key === '-') {
                    handleOperation(event.key);
                } else if (event.key === '*') {
                    handleOperation('×');
                } else if (event.key === '/') {
                    event.preventDefault();
                    handleOperation('/');
                }
                
                updateScreen();
            });

            // Initialiser l'écran
            updateScreen();
        });