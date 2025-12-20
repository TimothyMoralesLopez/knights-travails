class Graph {
  constructor() {
    this.adjacencyList = new Map(); 
  }

  addVertex(myVertex) {
    this.adjacencyList.set(`${myVertex}`, []); 
  }

  addEdge(fromVertex, toVertex) {
    this.adjacencyList.get(fromVertex).push(toVertex);
  }

  getKnightMoves(myVertex) {
    return this.adjacencyList.get(myVertex); 
  }
  
  isValidKnightMove(a, b) {
    return (a >= 0 && a <=7 && b >= 0 && b <= 7);
  }

  fillKnightBoard() {
    for (let x = 0; x < 8; x++) {
      for (let y = 0; y < 8; y++) {
        this.addVertex(`[${x}, ${y}]`);
        
        if (this.isValidKnightMove(x - 1, y - 2)) {
          this.addEdge(`[${x}, ${y}]`, `[${x - 1}, ${y - 2}]`);
        }

        if (this.isValidKnightMove(x + 1, y - 2)) {
          this.addEdge(`[${x}, ${y}]`, `[${x + 1}, ${y - 2}]`);
        }

        if (this.isValidKnightMove(x - 2, y - 1)) {
          this.addEdge(`[${x}, ${y}]`, `[${x - 2}, ${y - 1}]`);
        }

        if (this.isValidKnightMove(x - 2, y + 1)) {
          this.addEdge(`[${x}, ${y}]`, `[${x - 2}, ${y + 1}]`);
        }

        if (this.isValidKnightMove(x + 2, y - 1)) {
          this.addEdge(`[${x}, ${y}]`, `[${x + 2}, ${y - 1}]`);
        }

        if (this.isValidKnightMove(x + 2, y + 1)) {
          this.addEdge(`[${x}, ${y}]`, `[${x + 2}, ${y + 1}]`);
        }

        if (this.isValidKnightMove(x - 1, y + 2)) {
          this.addEdge(`[${x}, ${y}]`, `[${x - 1}, ${y + 2}]`);
        }

        if (this.isValidKnightMove(x + 1, y + 2)) {
          this.addEdge(`[${x}, ${y}]`, `[${x + 1}, ${y + 2}]`);
        }
      }
    }
  }

  knightMoves(start, finish) {
    const queue = [start]; 
    const visited = new Set([start]);
    const previous = new Map([[start, null]]);

    while (queue.length !== 0) {
      const currentVertex = queue.shift(); 

      if (currentVertex === finish) {
        break;
      }
      
      let myKnightMoves = this.getKnightMoves(currentVertex); 
      for (const move of myKnightMoves) {
        if (!visited.has(move)) {
          visited.add(move);
          previous.set(move, currentVertex);
          queue.push(move); 
        }
      }
    }
    
    const path = [];
    let myCurrent = finish;
    while (myCurrent !== null) {
      path.unshift(myCurrent);
      myCurrent = previous.get(myCurrent);
    }
    return path;
  }
}

const chessBoard = new Graph();
chessBoard.fillKnightBoard(); 
console.log(chessBoard); 
console.log(chessBoard.knightMoves('[0, 0]', '[3, 3]')); 