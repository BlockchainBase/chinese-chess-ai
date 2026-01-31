// 中国象棋游戏逻辑
const canvas = document.getElementById('chessboard');
const ctx = canvas.getContext('2d');

// 棋盘尺寸
const BOARD_WIDTH = 520;
const BOARD_HEIGHT = 600;
const CELL_SIZE = 50;
const OFFSET_X = 30;
const OFFSET_Y = 30;

// 棋子颜色
const PLAYER_RED = 'red';
const PLAYER_BLACK = 'black';

// 游戏状态
let board = [];
let currentPlayer = PLAYER_RED;
let selectedPiece = null;
let gameStatus = 'playing'; // playing, red_wins, black_wins
let difficulty = 'medium';

// 初始化棋盘
function initializeBoard() {
    // 创建空棋盘
    board = Array(10).fill().map(() => Array(9).fill(null));
    
    // 初始化红方棋子
    board[0][0] = { type: 'chariot', color: PLAYER_RED };
    board[0][1] = { type: 'horse', color: PLAYER_RED };
    board[0][2] = { type: 'elephant', color: PLAYER_RED };
    board[0][3] = { type: 'advisor', color: PLAYER_RED };
    board[0][4] = { type: 'general', color: PLAYER_RED };
    board[0][5] = { type: 'advisor', color: PLAYER_RED };
    board[0][6] = { type: 'elephant', color: PLAYER_RED };
    board[0][7] = { type: 'horse', color: PLAYER_RED };
    board[0][8] = { type: 'chariot', color: PLAYER_RED };
    
    board[2][1] = { type: 'cannon', color: PLAYER_RED };
    board[2][7] = { type: 'cannon', color: PLAYER_RED };
    
    for (let i = 0; i < 9; i += 2) {
        board[3][i] = { type: 'soldier', color: PLAYER_RED };
    }
    
    // 初始化黑方棋子
    board[9][0] = { type: 'chariot', color: PLAYER_BLACK };
    board[9][1] = { type: 'horse', color: PLAYER_BLACK };
    board[9][2] = { type: 'elephant', color: PLAYER_BLACK };
    board[9][3] = { type: 'advisor', color: PLAYER_BLACK };
    board[9][4] = { type: 'general', color: PLAYER_BLACK };
    board[9][5] = { type: 'advisor', color: PLAYER_BLACK };
    board[9][6] = { type: 'elephant', color: PLAYER_BLACK };
    board[9][7] = { type: 'horse', color: PLAYER_BLACK };
    board[9][8] = { type: 'chariot', color: PLAYER_BLACK };
    
    board[7][1] = { type: 'cannon', color: PLAYER_BLACK };
    board[7][7] = { type: 'cannon', color: PLAYER_BLACK };
    
    for (let i = 0; i < 9; i += 2) {
        board[6][i] = { type: 'soldier', color: PLAYER_BLACK };
    }
}

// 绘制棋盘
function drawBoard() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 绘制背景
    ctx.fillStyle = '#f5deb3';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 绘制横线
    for (let row = 0; row < 10; row++) {
        ctx.beginPath();
        ctx.moveTo(OFFSET_X, OFFSET_Y + row * CELL_SIZE);
        ctx.lineTo(OFFSET_X + 8 * CELL_SIZE, OFFSET_Y + row * CELL_SIZE);
        ctx.stroke();
    }
    
    // 绘制竖线
    for (let col = 0; col < 9; col++) {
        ctx.beginPath();
        ctx.moveTo(OFFSET_X + col * CELL_SIZE, OFFSET_Y);
        ctx.lineTo(OFFSET_X + col * CELL_SIZE, OFFSET_Y + 4 * CELL_SIZE);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(OFFSET_X + col * CELL_SIZE, OFFSET_Y + 5 * CELL_SIZE);
        ctx.lineTo(OFFSET_X + col * CELL_SIZE, OFFSET_Y + 9 * CELL_SIZE);
        ctx.stroke();
    }
    
    // 绘制九宫格斜线
    // 红方九宫
    ctx.beginPath();
    ctx.moveTo(OFFSET_X + 3 * CELL_SIZE, OFFSET_Y);
    ctx.lineTo(OFFSET_X + 5 * CELL_SIZE, OFFSET_Y + 2 * CELL_SIZE);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(OFFSET_X + 5 * CELL_SIZE, OFFSET_Y);
    ctx.lineTo(OFFSET_X + 3 * CELL_SIZE, OFFSET_Y + 2 * CELL_SIZE);
    ctx.stroke();
    
    // 黑方九宫
    ctx.beginPath();
    ctx.moveTo(OFFSET_X + 3 * CELL_SIZE, OFFSET_Y + 7 * CELL_SIZE);
    ctx.lineTo(OFFSET_X + 5 * CELL_SIZE, OFFSET_Y + 9 * CELL_SIZE);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(OFFSET_X + 5 * CELL_SIZE, OFFSET_Y + 7 * CELL_SIZE);
    ctx.lineTo(OFFSET_X + 3 * CELL_SIZE, OFFSET_Y + 9 * CELL_SIZE);
    ctx.stroke();
    
    // 绘制河界
    ctx.font = '20px Arial';
    ctx.fillStyle = 'gray';
    ctx.textAlign = 'center';
    ctx.fillText('楚河', OFFSET_X + 2 * CELL_SIZE, OFFSET_Y + 4.5 * CELL_SIZE);
    ctx.fillText('汉界', OFFSET_X + 6 * CELL_SIZE, OFFSET_Y + 4.5 * CELL_SIZE);
    
    // 绘制棋子
    for (let row = 0; row < 10; row++) {
        for (let col = 0; col < 9; col++) {
            const piece = board[row][col];
            if (piece) {
                drawPiece(row, col, piece.type, piece.color);
            }
        }
    }
}

// 绘制单个棋子
function drawPiece(row, col, type, color) {
    const x = OFFSET_X + col * CELL_SIZE;
    const y = OFFSET_Y + row * CELL_SIZE;
    
    // 绘制棋子圆圈
    ctx.beginPath();
    ctx.arc(x, y, CELL_SIZE * 0.4, 0, Math.PI * 2);
    ctx.fillStyle = 'white';
    ctx.fill();
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // 设置字体
    ctx.font = '24px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // 根据颜色设置文字颜色
    if (color === PLAYER_RED) {
        ctx.fillStyle = 'red';
    } else {
        ctx.fillStyle = 'black';
    }
    
    // 根据棋子类型绘制中文字符
    let char = '';
    switch(type) {
        case 'general': char = color === PLAYER_RED ? '帅' : '将'; break;
        case 'advisor': char = color === PLAYER_RED ? '仕' : '士'; break;
        case 'elephant': char = color === PLAYER_RED ? '相' : '象'; break;
        case 'horse': char = '马'; break;
        case 'chariot': char = '车'; break;
        case 'cannon': char = '炮'; break;
        case 'soldier': char = color === PLAYER_RED ? '兵' : '卒'; break;
    }
    
    ctx.fillText(char, x, y);
}

// 检查坐标是否在棋盘内
function isValidPosition(row, col) {
    return row >= 0 && row < 10 && col >= 0 && col < 9;
}

// 获取鼠标点击的棋盘坐标
function getBoardPosition(mouseX, mouseY) {
    // 转换为相对于棋盘的坐标
    const relX = mouseX - canvas.getBoundingClientRect().left - OFFSET_X;
    const relY = mouseY - canvas.getBoundingClientRect().top - OFFSET_Y;
    
    // 找到最近的交叉点
    let minDist = Infinity;
    let closestRow = -1, closestCol = -1;
    
    for (let row = 0; row < 10; row++) {
        for (let col = 0; col < 9; col++) {
            const x = col * CELL_SIZE;
            const y = row * CELL_SIZE;
            const dist = Math.sqrt(Math.pow(relX - x, 2) + Math.pow(relY - y, 2));
            
            if (dist < minDist) {
                minDist = dist;
                closestRow = row;
                closestCol = col;
            }
        }
    }
    
    // 检查距离是否在有效范围内
    if (minDist < CELL_SIZE * 0.6) {
        return { row: closestRow, col: closestCol };
    }
    
    return null;
}

// 检查移动是否合法
function isValidMove(fromRow, fromCol, toRow, toCol) {
    const piece = board[fromRow][fromCol];
    if (!piece) return false;
    
    // 不能吃自己的棋子
    if (board[toRow][toCol] && board[toRow][toCol].color === piece.color) {
        return false;
    }
    
    // 根据棋子类型检查移动规则
    switch(piece.type) {
        case 'general':
            return isValidGeneralMove(fromRow, fromCol, toRow, toCol);
        case 'advisor':
            return isValidAdvisorMove(fromRow, fromCol, toRow, toCol);
        case 'elephant':
            return isValidElephantMove(fromRow, fromCol, toRow, toCol);
        case 'horse':
            return isValidHorseMove(fromRow, fromCol, toRow, toCol);
        case 'chariot':
            return isValidChariotMove(fromRow, fromCol, toRow, toCol);
        case 'cannon':
            return isValidCannonMove(fromRow, fromCol, toRow, toCol);
        case 'soldier':
            return isValidSoldierMove(fromRow, fromCol, toRow, toCol);
        default:
            return false;
    }
}

// 将/帅移动规则
function isValidGeneralMove(fromRow, fromCol, toRow, toCol) {
    // 只能在九宫格内移动
    const isInRedPalace = toRow <= 2 && toCol >= 3 && toCol <= 5;
    const isInBlackPalace = toRow >= 7 && toCol >= 3 && toCol <= 5;
    
    if (!isInRedPalace && !isInBlackPalace) {
        return false;
    }
    
    // 只能移动一格，且只能横向或纵向
    const rowDiff = Math.abs(toRow - fromRow);
    const colDiff = Math.abs(toCol - fromCol);
    
    return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
}

// 士/仕移动规则
function isValidAdvisorMove(fromRow, fromCol, toRow, toCol) {
    // 只能在九宫格内移动
    const isInRedPalace = toRow <= 2 && toCol >= 3 && toCol <= 5;
    const isInBlackPalace = toRow >= 7 && toCol >= 3 && toCol <= 5;
    
    if (!isInRedPalace && !isInBlackPalace) {
        return false;
    }
    
    // 只能斜向移动一格
    const rowDiff = Math.abs(toRow - fromRow);
    const colDiff = Math.abs(toCol - fromCol);
    
    return rowDiff === 1 && colDiff === 1;
}

// 象/相移动规则
function isValidElephantMove(fromRow, fromCol, toRow, toCol) {
    // 不能过河
    const isRedElephant = board[fromRow][fromCol].color === PLAYER_RED;
    if (isRedElephant && toRow > 4) return false;
    if (!isRedElephant && toRow < 5) return false;
    
    // 移动两格斜向
    const rowDiff = Math.abs(toRow - fromRow);
    const colDiff = Math.abs(toCol - fromCol);
    
    if (rowDiff !== 2 || colDiff !== 2) {
        return false;
    }
    
    // 检查象眼是否被堵住
    const eyeRow = fromRow + (toRow - fromRow) / 2;
    const eyeCol = fromCol + (toCol - fromCol) / 2;
    
    return board[eyeRow][eyeCol] === null;
}

// 马移动规则
function isValidHorseMove(fromRow, fromCol, toRow, toCol) {
    const rowDiff = Math.abs(toRow - fromRow);
    const colDiff = Math.abs(toCol - fromCol);
    
    // L形移动：一行两列 或 两行一列
    if (!((rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2))) {
        return false;
    }
    
    // 检查马腿是否被蹩
    let legRow, legCol;
    if (rowDiff === 2) {
        legRow = fromRow + (toRow - fromRow) / 2;
        legCol = fromCol;
    } else {
        legRow = fromRow;
        legCol = fromCol + (toCol - fromCol) / 2;
    }
    
    return board[legRow][legCol] === null;
}

// 车移动规则
function isValidChariotMove(fromRow, fromCol, toRow, toCol) {
    // 必须在同一直线上
    if (fromRow !== toRow && fromCol !== toCol) {
        return false;
    }
    
    // 检查路径是否畅通
    if (fromRow === toRow) {
        // 水平移动
        const startCol = Math.min(fromCol, toCol);
        const endCol = Math.max(fromCol, toCol);
        
        for (let col = startCol + 1; col < endCol; col++) {
            if (board[fromRow][col]) {
                return false;
            }
        }
    } else {
        // 垂直移动
        const startRow = Math.min(fromRow, toRow);
        const endRow = Math.max(fromRow, toRow);
        
        for (let row = startRow + 1; row < endRow; row++) {
            if (board[row][fromCol]) {
                return false;
            }
        }
    }
    
    return true;
}

// 炮移动规则
function isValidCannonMove(fromRow, fromCol, toRow, toCol) {
    // 必须在同一直线上
    if (fromRow !== toRow && fromCol !== toCol) {
        return false;
    }
    
    // 检查路径和目标位置
    let piecesInPath = 0;
    
    if (fromRow === toRow) {
        // 水平移动
        const startCol = Math.min(fromCol, toCol);
        const endCol = Math.max(fromCol, toCol);
        
        for (let col = startCol + 1; col < endCol; col++) {
            if (board[fromRow][col]) {
                piecesInPath++;
            }
        }
    } else {
        // 垂直移动
        const startRow = Math.min(fromRow, toRow);
        const endRow = Math.max(fromRow, toRow);
        
        for (let row = startRow + 1; row < endRow; row++) {
            if (board[row][fromCol]) {
                piecesInPath++;
            }
        }
    }
    
    // 如果目标位置有棋子，需要隔一个子才能吃
    // 如果目标位置没棋子，则路径上不能有棋子
    const targetPiece = board[toRow][toCol];
    if (targetPiece) {
        return piecesInPath === 1;
    } else {
        return piecesInPath === 0;
    }
}

// 兵/卒移动规则
function isValidSoldierMove(fromRow, fromCol, toRow, toCol) {
    const piece = board[fromRow][fromCol];
    const isRed = piece.color === PLAYER_RED;
    
    const rowDiff = toRow - fromRow;
    const colDiff = Math.abs(toCol - fromCol);
    
    // 不能后退
    if (isRed && rowDiff < 0) return false;
    if (!isRed && rowDiff > 0) return false;
    
    // 未过河时只能向前
    if ((isRed && fromRow <= 4) || (!isRed && fromRow >= 5)) {
        // 未过河，只能向前移动一格
        return colDiff === 0 && Math.abs(rowDiff) === 1;
    } else {
        // 已过河，可以横向移动
        return (Math.abs(rowDiff) === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
    }
}

// 移动棋子
function movePiece(fromRow, fromCol, toRow, toCol) {
    if (!isValidMove(fromRow, fromCol, toRow, toCol)) {
        return false;
    }
    
    // 执行移动
    board[toRow][toCol] = board[fromRow][fromCol];
    board[fromRow][fromCol] = null;
    
    // 检查是否将军/将死
    if (board[toRow][toCol].type === 'general') {
        // 如果是老将被吃，则游戏结束
        if (isCheckmate(isRed ? PLAYER_BLACK : PLAYER_RED)) {
            gameStatus = isRed ? 'black_wins' : 'red_wins';
        }
    }
    
    return true;
}

// 检查是否将军
function isCheck(color) {
    // 找到对方的老将位置
    let generalPos = null;
    for (let row = 0; row < 10; row++) {
        for (let col = 0; col < 9; col++) {
            const piece = board[row][col];
            if (piece && piece.type === 'general' && piece.color === color) {
                generalPos = { row, col };
                break;
            }
        }
        if (generalPos) break;
    }
    
    if (!generalPos) return false;
    
    // 检查是否被对方攻击
    for (let fromRow = 0; fromRow < 10; fromRow++) {
        for (let fromCol = 0; fromCol < 9; fromCol++) {
            const piece = board[fromRow][fromCol];
            if (piece && piece.color !== color) {
                if (isValidMove(fromRow, fromCol, generalPos.row, generalPos.col)) {
                    return true;
                }
            }
        }
    }
    
    return false;
}

// 检查是否将死
function isCheckmate(color) {
    // 检查是否被将军
    if (!isCheck(color)) return false;
    
    // 尝试所有可能的移动，看是否能解除将军
    for (let fromRow = 0; fromRow < 10; fromRow++) {
        for (let fromCol = 0; fromCol < 9; fromCol++) {
            const piece = board[fromRow][fromCol];
            if (piece && piece.color === color) {
                for (let toRow = 0; toRow < 10; toRow++) {
                    for (let toCol = 0; toCol < 9; toCol++) {
                        // 保存原状态
                        const originalPiece = board[toRow][toCol];
                        
                        // 尝试移动
                        if (isValidMove(fromRow, fromCol, toRow, toCol)) {
                            board[toRow][toCol] = board[fromRow][fromCol];
                            board[fromRow][fromCol] = null;
                            
                            // 检查移动后是否仍然被将军
                            if (!isCheck(color)) {
                                // 恢复原状态
                                board[fromRow][fromCol] = piece;
                                board[toRow][toCol] = originalPiece;
                                return false; // 还能移动，不算将死
                            }
                            
                            // 恢复原状态
                            board[fromRow][fromCol] = piece;
                            board[toRow][toCol] = originalPiece;
                        }
                    }
                }
            }
        }
    }
    
    return true; // 所有移动都无法解除将军，即为将死
}

// AI算法 - MiniMax with Alpha-Beta Pruning
function aiMove() {
    if (currentPlayer !== PLAYER_BLACK || gameStatus !== 'playing') {
        return;
    }
    
    // 根据难度设置搜索深度
    let depth;
    switch(difficulty) {
        case 'easy': depth = 1; break;
        case 'medium': depth = 3; break;
        case 'hard': depth = 5; break;
        default: depth = 3;
    }
    
    // 简单AI：随机选择一个合法移动
    const moves = getAllValidMoves(PLAYER_BLACK);
    if (moves.length > 0) {
        // 使用评估函数选择最佳移动
        let bestMove = null;
        let bestValue = -Infinity;
        
        for (const move of moves) {
            // 执行移动
            const capturedPiece = board[move.toRow][move.toCol];
            board[move.toRow][move.toCol] = board[move.fromRow][move.fromCol];
            board[move.fromRow][move.fromCol] = null;
            
            // 评估这个移动
            const value = -minimax(depth - 1, PLAYER_RED, -Infinity, Infinity, false);
            
            // 撤销移动
            board[move.fromRow][move.fromCol] = board[move.toRow][move.toCol];
            board[move.toRow][move.toCol] = capturedPiece;
            
            if (value > bestValue) {
                bestValue = value;
                bestMove = move;
            }
        }
        
        if (bestMove) {
            movePiece(bestMove.fromRow, bestMove.fromCol, bestMove.toRow, bestMove.toCol);
            currentPlayer = PLAYER_RED;
            drawBoard();
            
            // 检查游戏是否结束
            if (isCheckmate(PLAYER_RED)) {
                gameStatus = 'black_wins';
                document.getElementById('status').textContent = '黑方获胜！';
            } else if (isCheck(PLAYER_RED)) {
                document.getElementById('status').textContent = '将军！轮到红方';
            } else {
                document.getElementById('status').textContent = '轮到红方';
            }
        }
    }
}

// 获取所有合法移动
function getAllValidMoves(color) {
    const moves = [];
    
    for (let fromRow = 0; fromRow < 10; fromRow++) {
        for (let fromCol = 0; fromCol < 9; fromCol++) {
            const piece = board[fromRow][fromCol];
            if (piece && piece.color === color) {
                for (let toRow = 0; toRow < 10; toRow++) {
                    for (let toCol = 0; toCol < 9; toCol++) {
                        if (isValidMove(fromRow, fromCol, toRow, toCol)) {
                            moves.push({
                                fromRow, fromCol, toRow, toCol
                            });
                        }
                    }
                }
            }
        }
    }
    
    return moves;
}

// Minimax算法
function minimax(depth, player, alpha, beta, isMaximizing) {
    if (depth === 0) {
        return evaluateBoard();
    }
    
    const moves = getAllValidMoves(player);
    if (moves.length === 0) {
        // 如果没有合法移动，检查是否被将死
        if (isCheckmate(player)) {
            return isMaximizing ? -10000 : 10000;
        } else {
            return 0; // 和棋
        }
    }
    
    if (isMaximizing) {
        let maxValue = -Infinity;
        for (const move of moves) {
            // 执行移动
            const capturedPiece = board[move.toRow][move.toCol];
            board[move.toRow][move.toCol] = board[move.fromRow][move.fromCol];
            board[move.fromRow][move.fromCol] = null;
            
            // 递归
            const value = minimax(depth - 1, player === PLAYER_RED ? PLAYER_BLACK : PLAYER_RED, alpha, beta, false);
            
            // 撤销移动
            board[move.fromRow][move.fromCol] = board[move.toRow][move.toCol];
            board[move.toRow][move.toCol] = capturedPiece;
            
            maxValue = Math.max(maxValue, value);
            alpha = Math.max(alpha, value);
            
            if (beta <= alpha) {
                break; // Alpha-Beta剪枝
            }
        }
        return maxValue;
    } else {
        let minValue = Infinity;
        for (const move of moves) {
            // 执行移动
            const capturedPiece = board[move.toRow][move.toCol];
            board[move.toRow][move.toCol] = board[move.fromRow][move.fromCol];
            board[move.fromRow][move.fromCol] = null;
            
            // 递归
            const value = minimax(depth - 1, player === PLAYER_RED ? PLAYER_BLACK : PLAYER_RED, alpha, beta, true);
            
            // 撤销移动
            board[move.fromRow][move.fromCol] = board[move.toRow][move.toCol];
            board[move.toRow][move.toCol] = capturedPiece;
            
            minValue = Math.min(minValue, value);
            beta = Math.min(beta, value);
            
            if (beta <= alpha) {
                break; // Alpha-Beta剪枝
            }
        }
        return minValue;
    }
}

// 评估棋盘状态
function evaluateBoard() {
    let score = 0;
    
    for (let row = 0; row < 10; row++) {
        for (let col = 0; col < 9; col++) {
            const piece = board[row][col];
            if (piece) {
                // 基础分数
                let pieceValue = 0;
                switch(piece.type) {
                    case 'general': pieceValue = 1000; break;
                    case 'advisor': pieceValue = 80; break;
                    case 'elephant': pieceValue = 80; break;
                    case 'horse': pieceValue = 400; break;
                    case 'chariot': pieceValue = 900; break;
                    case 'cannon': pieceValue = 450; break;
                    case 'soldier': 
                        pieceValue = 100;
                        // 过河后加分
                        if ((piece.color === PLAYER_RED && row > 4) || 
                            (piece.color === PLAYER_BLACK && row < 5)) {
                            pieceValue += 50;
                        }
                        break;
                }
                
                // 根据颜色调整分数
                if (piece.color === PLAYER_RED) {
                    score += pieceValue;
                } else {
                    score -= pieceValue;
                }
            }
        }
    }
    
    return score;
}

// 设置难度
function setDifficulty(level) {
    difficulty = level;
    document.getElementById('difficulty').textContent = 
        level === 'easy' ? '简单' : 
        level === 'medium' ? '中等' : '困难';
}

// 重新开始游戏
function restartGame() {
    initializeBoard();
    currentPlayer = PLAYER_RED;
    selectedPiece = null;
    gameStatus = 'playing';
    document.getElementById('status').textContent = '轮到红方';
    drawBoard();
}

// 鼠标点击事件
canvas.addEventListener('click', function(e) {
    if (gameStatus !== 'playing' || currentPlayer !== PLAYER_RED) {
        return;
    }
    
    const pos = getBoardPosition(e.clientX, e.clientY);
    if (!pos) return;
    
    const row = pos.row;
    const col = pos.col;
    
    // 如果已经选择了棋子
    if (selectedPiece) {
        // 尝试移动到点击位置
        if (movePiece(selectedPiece.row, selectedPiece.col, row, col)) {
            // 移动成功，切换玩家
            currentPlayer = PLAYER_BLACK;
            selectedPiece = null;
            drawBoard();
            
            // 检查游戏是否结束
            if (isCheckmate(PLAYER_RED)) {
                gameStatus = 'black_wins';
                document.getElementById('status').textContent = '黑方获胜！';
            } else if (isCheck(PLAYER_RED)) {
                document.getElementById('status').textContent = '将军！轮到黑方';
            } else {
                document.getElementById('status').textContent = '轮到黑方';
            }
            
            // AI回合
            setTimeout(aiMove, 500);
        } else {
            // 移动不合法，取消选择或选择新棋子
            if (board[row][col] && board[row][col].color === PLAYER_RED) {
                selectedPiece = { row, col };
            } else {
                selectedPiece = null;
            }
            drawBoard();
        }
    } else {
        // 选择棋子
        if (board[row][col] && board[row][col].color === PLAYER_RED) {
            selectedPiece = { row, col };
            drawBoard();
        }
    }
});

// 初始化游戏
initializeBoard();
drawBoard();
document.getElementById('status').textContent = '轮到红方';