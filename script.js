class Board {
  constructor(directed = false) {
    this.adjacencyList = new Map(); 
    this.directed = directed; 
  }

  addVertex(myVertex) {
    this.adjacencyList.set(`${myVertex}`, []); 
  }

  addEdge(fromVertex, toVertex) {
    this.adjacencyList.get(fromVertex).push(toVertex);

    if (this.directed = false) {
      this.adjacencyList.get(toVertex).push(fromVertex); 
    }
  }

  bfs(start) {
    const queue = [start]; 
    const visited = []; 

    while (queue.length !== 0) {
      const myVertex = queue.shift(); 

      if (!visited.includes(myVertex)) {
        visited.push(myVertex);
      
        let neighbors = this.getNeighbors(myVertex); 
        for (const neighbor of neighbors) {
          queue.push(neighbor); 
        }
      }
    }
    return visited; 
  }

  getNeighbors(myVertex) {
    return this.adjacencyList.get(myVertex);
  }

  fillBoard() {
    for (let x = 0; x < 8; x++) {
      for (let y = 0; y < 8; y++) {
        let coords = `[${x}, ${y}]`;
        this.addVertex(coords);
        switch (coords) { 
        case '[0, 0]':
          this.addEdge(`[${x}, ${y}]`, `[${x + 1}, ${y}]`);
          this.addEdge(`[${x}, ${y}]`, `[${x}, ${y + 1}]`); 
          continue;
        case '[7, 0]': 
          this.addEdge(`[${x}, ${y}]`, `[${x - 1}, ${y}]`);
          this.addEdge(`[${x}, ${y}]`, `[${x}, ${y + 1}]`); 
          continue;
        case '[0, 7]':
          this.addEdge(`[${x}, ${y}]`, `[${x}, ${y - 1}]`);
          this.addEdge(`[${x}, ${y}]`, `[${x + 1}, ${y}]`); 
          continue;
        case '[7, 7]':
          this.addEdge(`[${x}, ${y}]`, `[${x - 1}, ${y}]`);
          this.addEdge(`[${x}, ${y}]`, `[${x}, ${y - 1}]`); 
          continue;
      }

      if (x >= 1 && x <= 6 && y === 7) {
        this.addEdge(`[${x}, ${y}]`, `[${x}, ${y - 1}]`);
        this.addEdge(`[${x}, ${y}]`, `[${x - 1}, ${y}]`);
        this.addEdge(`[${x}, ${y}]`, `[${x + 1}, ${y}]`);
        continue; 
      }

      if (x === 0 && y >= 1 && y <= 6) {
        this.addEdge(`[${x}, ${y}]`, `[${x}, ${y - 1}]`);
        this.addEdge(`[${x}, ${y}]`, `[${x + 1}, ${y}]`);
        this.addEdge(`[${x}, ${y}]`, `[${x}, ${y + 1}]`);
        continue;
      }

      if (x >= 1 && x <= 6 && y === 0) {
        this.addEdge(`[${x}, ${y}]`, `[${x - 1}, ${y}]`);
        this.addEdge(`[${x}, ${y}]`, `[${x + 1}, ${y}]`);
        this.addEdge(`[${x}, ${y}]`, `[${x}, ${y + 1}]`);
        continue;
      }

      if (x === 7 && y >= 1 && y <= 6) {
        this.addEdge(`[${x}, ${y}]`, `[${x}, ${y - 1}]`);
        this.addEdge(`[${x}, ${y}]`, `[${x - 1}, ${y}]`);
        this.addEdge(`[${x}, ${y}]`, `[${x}, ${y + 1}]`);
        continue;
      }

      this.addEdge(`[${x}, ${y}]`, `[${x}, ${y - 1}]`);
      this.addEdge(`[${x}, ${y}]`, `[${x - 1}, ${y}]`);
      this.addEdge(`[${x}, ${y}]`, `[${x + 1}, ${y}]`);
      this.addEdge(`[${x}, ${y}]`, `[${x}, ${y + 1}]`);
      }
    }
  }
}

const chessBoard = new Board();
chessBoard.fillBoard(); 
console.log(chessBoard); 
console.log(chessBoard.bfs('[0, 0]')); 