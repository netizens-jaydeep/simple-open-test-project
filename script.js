document.getElementById('clickMe').addEventListener('click', () => {
    document.getElementById('output').innerText =
        'Button clicked at ' + new Date().toLocaleTimeString();
});
