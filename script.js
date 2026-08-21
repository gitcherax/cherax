var REDIRECT_URL = 'https://freetomacx.com/hax/';
var SECS = 5;
var CIRC = 2 * Math.PI * 76;

(function() {
    var g = document.getElementById('tickGroup');
    var cx = 90,
        cy = 90,
        rOuter = 88,
        rInner = 82;
    for (var i = 0; i < 24; i++) {
        var a = (i / 24) * Math.PI * 2;
        var x1 = cx + rInner * Math.cos(a);
        var y1 = cy + rInner * Math.sin(a);
        var x2 = cx + rOuter * Math.cos(a);
        var y2 = cy + rOuter * Math.sin(a);
        var line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', x1);
        line.setAttribute('y1', y1);
        line.setAttribute('x2', x2);
        line.setAttribute('y2', y2);
        line.setAttribute('class', 'ret-tick');
        if (i % 6 === 0) line.setAttribute('stroke', 'rgba(76,243,255,0.5)');
        g.appendChild(line);
    }
})();

(function() {
    var box = document.getElementById('particles');
    var tokens = ['0x1F', '0x4C', '01001', '11010', '0xAA', '0x7E', '10110', '0xFF', '00101'];
    for (var i = 0; i < 18; i++) {
        var p = document.createElement('div');
        p.className = 'particle';
        p.textContent = tokens[Math.floor(Math.random() * tokens.length)];
        p.style.left = (Math.random() * 96) + '%';
        p.style.setProperty('--pt-dur', (10 + Math.random() * 14) + 's');
        p.style.setProperty('--pt-delay', (Math.random() * 10) + 's');
        box.appendChild(p);
    }
})();

var cdVal = SECS;
var timer = null;

function initCountdown() {
    var arc = document.getElementById('retArc');
    var numEl = document.getElementById('reticleNum');
    var fillEl = document.getElementById('progBar');
    var pctEl = document.getElementById('progPct');

    arc.style.strokeDasharray = CIRC;
    arc.style.strokeDashoffset = 0;

    timer = setInterval(function() {
        var elapsed = SECS - cdVal;
        numEl.textContent = cdVal;
        fillEl.style.width = ((elapsed / SECS) * 100) + '%';
        pctEl.textContent = Math.round((elapsed / SECS) * 100) + '%';
        arc.style.strokeDashoffset = (cdVal / SECS) * CIRC;

        cdVal--;
        if (cdVal < 0) {
            clearInterval(timer);
            doRedirect();
        }
    }, 1000);
}

function doRedirect() {
    var term = document.getElementById('terminal');
    term.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    term.style.opacity = '0';
    term.style.transform = 'scale(0.96)';

    setTimeout(function() {
        window.location.replace(REDIRECT_URL);
    }, 500);
}

document.getElementById('enterBtn').addEventListener('click', function() {
    clearInterval(timer);
    doRedirect();
});

initCountdown();