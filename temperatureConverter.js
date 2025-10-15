const tempInput = document.getElementById('tempInput');
const conversionType = document.getElementById('conversionType');
const convertBtn = document.getElementById('convertBtn');
const tempResult = document.getElementById('tempResult');


const celsiusToFahrenheit = (celsius) => {
    return(celsius * 9/5) + 32;
}

const fahrenheitToCelsius = (fahrenheit) => {
    return(fahrenheit - 32) * 5/9;
}

const setResult = (msg) => {
    tempResult ? tempResult.textContent = msg : null;
}

const handleConvert = () => {
    if (!tempInput) return;

    const t = tempInput.value.trim();

    t === '' ? (
        setResult('Please enter a temp... value.'),
        tempInput.focus()
    ) : null;

    if (t === '') return;

    const temp = parseFloat(t);

    isNaN(temp) ? (
        setResult('Please enter an valid number.'),
        tempInput.select()
    ) : null;

    if (isNaN(temp)) return;

    const type = conversionType ? conversionType.value : 'cToF';

    const result = type === 'cToF' ? celsiusToFahrenheit(temp) : fahrenheitToCelsius(temp);

    const resultMessage = type === 'cToF' ? `${temp}C = ${result.toFixed(2)}F` :  `${temp}F = ${result.toFixed(2)}C`;

    setResult(resultMessage);
};

if (convertBtn) convertBtn.addEventListener('click', handleConvert);
if (tempInput) {
    tempInput.addEventListener('keydown', (e) => {
        e.key === 'Enter' ? handleConvert() : null;
    });
}