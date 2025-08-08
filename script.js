const labyrinthElem = document.getElementById('labyrinth');
const timerElem = document.getElementById('timeLeft');
const messageElem = document.getElementById('message');
const retryBtn = document.getElementById('retryBtn');

const rows = 12;
const cols = 12;

let labyrinth = [];
let playerPos = {x: 0, y: 0};
let timeLeft = 60;
let timerInterval = null;
let gameEnded = false;
let darkFallPassed = false;

// Cell types
const CELL_TYPES = {
  EMPTY: 'empty',
  WALL: 'wall',
  START: 'start',
  GOAL: 'goal',
  RED_FALL: 'red-fall',
  BLACK_FALL: 'black-fall',
  PURPLE_FALL: 'purple-fall'
};

// Labyrinth template - 0 = empty, 1 = wall
// We'll create maze with walls and open paths, with fixed start & goal
// Also place falls randomly on empty cells (except start/goal)
// We'll force player to pass at least one black-fall on the path by placing it on the path

// To make things easier: 
// 1. We'll generate maze by carving paths manually
// 2. Then randomly place falls on some empty cells

// Create empty labyrinth
function createEmptyLabyrinth() {
  const grid = [];
  for(let r=0; r<rows; r++) {
    const row = [];
    for(let c=0; c<cols; c++) {
      row.push(CELL_TYPES.WALL);
    }
    grid.push(row);
  }
  return grid;
}

// Carve paths in labyrinth (simple predefined maze for demo)
function carvePaths(grid) {
  // Carve a basic path that forces the player to go through a black-fall

  // Clear main path (start top-left to bottom-right)
  for(let i=0; i<cols; i++) {
    grid[0][i] = CELL_TYPES.EMPTY;
    grid[i][0] = CELL_TYPES.EMPTY;
  }
  for(let r=1; r<rows; r++) {
    grid[r][cols-1] = CELL_TYPES.EMPTY;
  }
  for(let c=1; c<cols-1; c++) {
    grid[rows-1][c] = CELL_TYPES.EMPTY;
  }

  // Extra paths
  grid[2][2] = CELL_TYPES.EMPTY;
  grid[3][2] = CELL_TYPES.EMPTY;
  grid[3][3] = CELL_TYPES.EMPTY;
  grid[4][3] = CELL_TYPES.EMPTY;

  // Mark start and goal
  grid[0][0] = CELL_TYPES.START;
  grid[rows-1][cols-1] = CELL_TYPES.GOAL;

  return grid;
}

// Place falls on labyrinth
function placeFalls(grid) {
  // Place red falls on random empty cells except start and goal
  const emptyCells = [];
  for(let r=0; r<rows; r++) {
    for(let c=0; c<cols; c++) {
      if(grid[r][c] === CELL_TYPES.EMPTY) {
        emptyCells.push({r, c});
      }
    }
  }

  // Choose random empty cells for falls
  shuffleArray(emptyCells);

  // Place 3 red falls
  for(let i=0; i<3 && i < emptyCells.length; i++) {
    const {r,c} = emptyCells[i];
    grid[r][c] = CELL_TYPES.RED_FALL;
  }

  // Place 2 purple falls
  for(let i=3; i<5 && i < emptyCells.length; i++) {
    const {r,c} = emptyCells[i];
    grid[r][c] = CELL_TYPES.PURPLE_FALL
