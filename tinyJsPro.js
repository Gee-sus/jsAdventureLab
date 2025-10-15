const classicBtn = document.getElementById('classicBtn');
const arrowBtn = document.getElementById('arrowBtn');
const result = document.getElementById('result');

function handleClassicClick() {
    const date = new Date().toLocaleDateString();
    result.textContent =`classic clicked at ${date}`;
    console.log(`Classic handler ran at ${date}`);
}

const handleArrowClick = () => {
    const time = new Date().toLocaleTimeString();
    result.textContent = `Arrow clicked at ${time}`;
    console.log(`Arrow handler ran at ${time}`);
}


classicBtn.addEventListener('click', handleClassicClick);
arrowBtn.addEventListener('click', handleArrowClick);

(() => {
    const already = document.querySelector('script[src$="guessTheNumber.js"]');
    if (already) return;

    const s = document.createElement('script');
    s.src = "guessTheNumber.js"
    s.async = true;

    s.onload = () => console.log('guessTheNumber.js loaded');
s.onerror = (e) => console.log('Failed to load guessTheNumber.js', e); 
    document.head.appendChild(s);
    
})();

(() => {
    
    const s = document.createElement('script');
    s.src = "temperatureConverter.js";
    s.async = true;

    s.onload = () => console.log('temperatureConverter.js is loaded');
    s.onerror = (e) => cosole.log('Failed ot load the file', e);
    document.head.appendChild(s);
}) ();