// Utility to get a random integer between min and max inclusive
function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
//hello
// Generate a random point and a line y=mx+b
function generateProblem() {
    // Random point with single digit coordinates
    const x = randInt(1, 9);
    const y = randInt(1, 9);
    // 50% chance the point is on the line
    let m, b, onLine;
    if (Math.random() < 0.5) {
        // Point is on the line
        m = randInt(-3, 3);
        b = y - m * x;
        onLine = true;
    } else {
        // Point is not on the line
        m = randInt(-3, 3);
        do { b = randInt(-9, 9); } while (y === m * x + b);
        onLine = false;
    }
    return { x, y, m, b, onLine };
}

function renderProblem(problem) {
    document.getElementById('problem').innerHTML =
        `<strong>Point:</strong> (${problem.x}, ${problem.y})<br><strong>Line:</strong> y = ${problem.m}x + ${problem.b}`;
}

function drawCartesian(problem) {
    const canvas = document.getElementById('cartesian');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Draw axes
    ctx.strokeStyle = '#888';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(40, 200); ctx.lineTo(360, 200); // x-axis
    ctx.moveTo(200, 40); ctx.lineTo(200, 360); // y-axis
    ctx.stroke();
    // Draw grid
    ctx.strokeStyle = '#eee';
    for (let i = 0; i <= 8; i++) {
        let px = 40 + i * 40;
        ctx.beginPath();
        ctx.moveTo(px, 40); ctx.lineTo(px, 360);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(40, px); ctx.lineTo(360, px);
        ctx.stroke();
    }
    // Draw point
    ctx.fillStyle = '#d7263d';
    const px = 40 + (problem.x - 1) * 40;
    const py = 360 - (problem.y - 1) * 40;
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, 2 * Math.PI);
    ctx.fill();
    // Draw line y=mx+b
    ctx.strokeStyle = '#0078d7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    let first = true;
    for (let gx = 1; gx <= 9; gx++) {
        let gy = problem.m * gx + problem.b;
        if (gy >= 1 && gy <= 9) {
            let cx = 40 + (gx - 1) * 40;
            let cy = 360 - (gy - 1) * 40;
            if (first) {
                ctx.moveTo(cx, cy);
                first = false;
            } else {
                ctx.lineTo(cx, cy);
            }
        }
    }
    ctx.stroke();
}

function explain(problem) {
    const { x, y, m, b, onLine } = problem;
    let explanation = `<strong>Step 1:</strong> Plug the point into the line equation.<br>`;
    explanation += `y = mx + b → ${y} = ${m} × ${x} + ${b}<br>`;
    explanation += `<strong>Step 2:</strong> Calculate the right side.<br>`;
    explanation += `${m} × ${x} + ${b} = ${m * x + b}<br>`;
    explanation += `<strong>Step 3:</strong> Compare with y.<br>`;
    explanation += `${y} ${y === m * x + b ? '=' : '≠'} ${m * x + b}<br>`;
    explanation += `<strong>Conclusion:</strong> The point (${x}, ${y}) ` +
        (onLine ? 'is' : 'is <b>not</b>') + ` on the line y = ${m}x + ${b}.`;
    return explanation;
}


// --- UI Logic ---
let currentProblem = generateProblem();
renderProblem(currentProblem);
document.getElementById('cartesian').classList.add('hidden');
document.getElementById('explanation').classList.add('hidden');

document.getElementById('checkBtn').onclick = function () {
    document.getElementById('explanation').innerHTML = explain(currentProblem);
    document.getElementById('explanation').classList.remove('hidden');
    document.getElementById('cartesian').classList.remove('hidden');
    drawCartesian(currentProblem);
};

document.getElementById('resetBtn').onclick = function () {
    currentProblem = generateProblem();
    renderProblem(currentProblem);
    document.getElementById('explanation').classList.add('hidden');
    document.getElementById('cartesian').classList.add('hidden');
};
