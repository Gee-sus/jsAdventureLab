"use strict";

const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const resetBtn = document.getElementById('resetBtn');
const promptBtn = document.getElementById('promptBtn');
const statusE1 = document.getElementById('status');
const attemptsE1 = document.getElementById('attempts');

const MIN = 1;
const MAX = 100;

let secret = 0;
let attempts = 0;

const setStatus = (msg) => { if (statusE1) statusE1.textContent = msg;};
const updateAttempts = () => { if (attemptsE1) attemptsE1.textContent = `attempts: ${attempts}`; };
const rollSecret = () => { secret = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;};

const newGame = () => {
    rollSecret();
    attempts = 0;
    setStatus(`new game started. Guess a number ${MIN}-${MAX}.`);
    updateAttempts();
    if (guessInput) {
        guessInput.value = "";
        guessInput.focus();
    }};

const handleGuess = () => {
    if (!guessInput) return;

    const raw = guessInput.value.trim();

    if(raw === '') {
        setStatus('Yo, enter a number, bro.');
        guessInput.focus();
        return;
    }
    const n = Number(raw);

    if (!Number.isInteger(n) || n < MIN || n > MAX) {
        setStatus(`Enter whole number between ${MIN} and ${MAX}.`);
        guessInput.select();
        return;
    }

    attempts += 1;
    updateAttempts();

    if (n === secret) {
        setStatus(`Correct! it was ${secret}. Press reset to play again`);
    } else if (n < secret) {
        setStatus(`Too low. Aim high`);
    } else {
        setStatus(`Too High. Aim low`);
    }
    guessInput.select();

}

const promptMode = () => {
    const target = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
    let tries = 0;
    let input = prompt(`Prompt mode: Guess a number ${MAX}-${MIN}. Cancel to stop.`);

    while (input !== null) {
        const val = Number(String(input).trim());
        if (!Number.isInteger(val) || val < MIN || val > MAX) {
            input = prompt(`Invalid. Enter a whole number between ${MAX}-${MIN}.`);
            continue;}
    
        tries += 1;

        if (val === target) {
            alert(`Correct! it was ${target}. You needed ${tries} ${tries === 1 ? 'try' : 'tries'}`);
            setStatus("Prompt Mode: Sucess!");
            return;}
    

        input = prompt(val < target ? "Too low, try again:" : "too high, try again:");
    }

    setStatus("Prompt mode canceled.");
};


if (guessBtn) guessBtn.addEventListener('click', handleGuess);
if (resetBtn) resetBtn.addEventListener('click', newGame);
if (promptBtn) promptBtn.addEventListener('click', promptMode);
if (guessInput) guessInput.addEventListener('keydown', (e) => {
    if(e.key === 'Enter') handleGuess();
});

newGame();