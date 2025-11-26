function squares() {
    const inputStr = document.getElementById('input').value;
    const output = document.getElementById('output');

    output.textContent = '';

    try {
        const tokens = inputStr.trim().split(/\s+/);
        if (tokens.length < 2)
            throw new Error("Invalid input");

        let index = 0;
        const n = parseInt(tokens[index++], 10);
        const size = n * n;

        let grid = [];
        let uniqueSymbols = new Set();


        for (let r = 0; r < size; r++) {
            let row = [];
            for (let c = 0; c < size; c++) {
                if (index >= tokens.length)
                    throw new Error("not enough symbols");
                let val = tokens[index++];
                row.push(val);
                if (val !== '0')
                    uniqueSymbols.add(val);
            }
            grid.push(row);
        }

        const symbols = Array.from(uniqueSymbols);

        if (solve(grid, size, n, symbols)) {
            output.textContent = grid.map(row => row.join(' ')).join('\n');
        }
        else {
            output.textContent = "No solution";
        }
    }
    catch (e) {
        output.textContent = "Error: " + e.message;
    }
}

function isValid(board, row, col, char, size, n) {
    for (let i = 0; i < size; i++) {
        if (board[row][i] === char)
            return false;
        if (board[i][col] === char)
            return false;
    }

    const startRow = Math.floor(row/n) * n;
    const startCol = Math.floor(col/n) * n;

    for (let i = 0; i<n; i++) {
        for (let j = 0; j < n; j++) {
            if (board[startRow + i][startCol + j] === char)
                return false;
        }
    }
    return true;
}


function solve (board, size, n, symbols) {
    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
            if (board[row][col] === '0') {
                for (let char of symbols) {
                    if (isValid(board, row, col, char, size, n)) {
                        board[row][col] = char;

                        if (solve(board, size, n, symbols))
                            return true;

                        board[row][col] = '0';
                    }
                }
                return false;
            }
        }
    }
    return true
}