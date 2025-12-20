class Board {
  constructor() {
    this.adjacencyList = new Map(); 
    this.knightList = new Map(); 
  }

  addVertex(myVertex) {
    this.adjacencyList.set(`${myVertex}`, []); 
  }

  addEdge(fromVertex, toVertex) {
    this.adjacencyList.get(fromVertex).push(toVertex);
  }

  addKnightVertex(myVertex) {
    this.knightList.set(`${myVertex}`, []); 
  }

  addKnightEdge(fromVertex, toVertex) {
    this.knightList.get(fromVertex).push(toVertex);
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

  findShortestPath(start, finish) {
    const queue = [start]; 
    const visited = new Set([start]);
    const previous = new Map([[start, null]]);

    while (queue.length !== 0) {
      const currentVertex = queue.shift(); 

      if (currentVertex === finish) {
        break;
      }
      
      let neighbors = this.getNeighbors(currentVertex); 
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          previous.set(neighbor, currentVertex);
          queue.push(neighbor); 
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

  getKnightMoves(myVertex) {
    return this.knightList.get(myVertex); 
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
  
  isValidKnightMove(a, b) {
    return (a >= 0 && a <=7 && b >= 0 && b <= 7);
  }

  fillKnightBoard() {
    for (let x = 0; x < 8; x++) {
      for (let y = 0; y < 8; y++) {
        this.addKnightVertex(`[${x}, ${y}]`);
        
        if (this.isValidKnightMove(x - 1, y - 2)) {
          this.addKnightEdge(`[${x}, ${y}]`, `[${x - 1}, ${y - 2}]`);
        }

        if (this.isValidKnightMove(x + 1, y - 2)) {
          this.addKnightEdge(`[${x}, ${y}]`, `[${x + 1}, ${y - 2}]`);
        }

        if (this.isValidKnightMove(x - 2, y - 1)) {
          this.addKnightEdge(`[${x}, ${y}]`, `[${x - 2}, ${y - 1}]`);
        }

        if (this.isValidKnightMove(x - 2, y + 1)) {
          this.addKnightEdge(`[${x}, ${y}]`, `[${x - 2}, ${y + 1}]`);
        }

        if (this.isValidKnightMove(x + 2, y - 1)) {
          this.addKnightEdge(`[${x}, ${y}]`, `[${x + 2}, ${y - 1}]`);
        }

        if (this.isValidKnightMove(x + 2, y + 1)) {
          this.addKnightEdge(`[${x}, ${y}]`, `[${x + 2}, ${y + 1}]`);
        }

        if (this.isValidKnightMove(x - 1, y + 2)) {
          this.addKnightEdge(`[${x}, ${y}]`, `[${x - 1}, ${y + 2}]`);
        }

        if (this.isValidKnightMove(x + 1, y + 2)) {
          this.addKnightEdge(`[${x}, ${y}]`, `[${x + 1}, ${y + 2}]`);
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

const chessBoard = new Board();
chessBoard.fillKnightBoard(); 
console.log(chessBoard); 
console.log(chessBoard.knightMoves('[0, 0]', '[3, 3]')); 