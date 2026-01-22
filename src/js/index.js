// --- 1. SELEKSI DOM (Perbaikan Selector & Nama Variable) ---
const numberButtons = document.querySelectorAll('[data-number]');
const operationButtons = document.querySelectorAll('[data-operation]');
const equalsButton = document.querySelector('[data-equals]');
const deleteButton = document.querySelector('[data-delete]');
const allClearButton = document.querySelector('[data-all-clear]'); // Koreksi selector & nama
const previousOperandTextElement = document.querySelector('[data-previous-operand]');
const currentOperandTextElement = document.querySelector('[data-current-operand]');

// --- 2. STATE VARIABEL ---
let currentOperand = '';
let previousOperand = '';
let operation = undefined;

// --- 3. KUMPULAN FUNGSI (LOGIC) ---

function clear() {
    currentOperand = '';
    previousOperand = '';
    operation = undefined;
}

function deleteNumber() {
    // Hapus satu karakter dari belakang
    currentOperand = currentOperand.toString().slice(0, -1);
}

function appendNumber(number) {
    if (number === '.' && currentOperand.includes('.')) return;
    currentOperand = currentOperand.toString() + number.toString();
}

function chooseOperation(op) {
    if (currentOperand === '') return;
    if (previousOperand !== '') {
        compute();
    }
    operation = op;
    previousOperand = currentOperand;
    currentOperand = '';
}

function compute() {
    let computation;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    if (isNaN(prev) || isNaN(current)) return;
    
    switch (operation) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '*': // Pastikan di HTML tombol kalinya pake simbol '*' atau sesuaikan case ini
            computation = prev * current;
            break;
        case '÷': // Pastikan simbol bagi di HTML sama persis dengan yang di sini
            computation = prev / current;
            break;
        default:
            return;
    }
    currentOperand = computation;
    operation = undefined;
    previousOperand = '';
}

function getDisplayNumber(number) {
    const stringNumber = number.toString();
    const integerDigits = parseFloat(stringNumber.split('.')[0]);
    const decimalDigits = stringNumber.split('.')[1];

    let integerDisplay;
    if (isNaN(integerDigits)) {
        integerDisplay = '';
    } else {
        integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
    }

    if (decimalDigits != null) {
        return `${integerDisplay}.${decimalDigits}`;
    } else {
        return integerDisplay;
    }
}

function updateDisplay() {
    // 1. Bungkus angka utama pake formatter biar ada komanya
    currentOperandTextElement.innerText = getDisplayNumber(currentOperand);
    
    if (operation != null) {
        // 2. Bungkus angka previous juga, dan assign (pakai =) dengan benar
        previousOperandTextElement.innerText = 
            `${getDisplayNumber(previousOperand)} ${operation}`;
    } else {
        previousOperandTextElement.innerText = '';
    }
}

// --- 4. EVENT LISTENERS (PASANG KUPING) ---

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        appendNumber(button.innerText);
        updateDisplay();
    });
});

operationButtons.forEach(button => {
    button.addEventListener('click', () => {
        chooseOperation(button.innerText);
        updateDisplay();
    });
});

// INI YANG TADI SALAH/HILANG:
allClearButton.addEventListener('click', () => { // Sekarang namanya udah bener 'allClearButton'
    clear();
    updateDisplay();
});

deleteButton.addEventListener('click', () => { // Ini tadi belum ada
    deleteNumber();
    updateDisplay();
});

equalsButton.addEventListener('click', () => {
    compute();
    updateDisplay();
});

// --- KEYBOARD SUPPORT ---
window.addEventListener('keydown', (e) => {
    // 1. Cek Angka (0-9) atau Titik (.)
    if (
        (e.key >= 0 && e.key <= 9) || 
        e.key === '.'
    ) {
        appendNumber(e.key);
        updateDisplay();
    }
    
    // 2. Cek Operator (+, -, *, /)
    if (e.key === '+' || e.key === '-' || e.key === '*') {
        chooseOperation(e.key);
        updateDisplay();
    }
    
    // Khusus pembagian, kadang user ngetik '/'
    if (e.key === '/') {
        // Mencegah fitur "Quick Find" browser Firefox/Chrome
        e.preventDefault(); 
        chooseOperation('÷'); // Sesuaikan simbol dengan logic kamu
        updateDisplay();
    }

    // 3. Cek Enter atau = (Buat Hasil)
    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault(); // Biar gak submit form (kalau ada)
        compute();
        updateDisplay();
    }

    // 4. Cek Backspace (Hapus satu)
    if (e.key === 'Backspace') {
        deleteNumber();
        updateDisplay();
    }

    // 5. Cek Escape (AC / Clear All)
    if (e.key === 'Escape') {
        clear();
        updateDisplay();
    }
});
