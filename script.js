class Board {
  constructor(directed = false) {
    this.adjacencyList = new Map(); 
    this.directed = directed; 
  }

  addVertex(myVertex) {
    if (!this.adjacencyList.has(myVertex)) {
      this.adjacencyList.set(myVertex, []); 
    }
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

  fillBoard(vertices) {
    if (vertices <= 0 || vertices === null) {
      throw Error("Invalid number of vertices!");
    }

    for (let i = 0; i < vertices; i++) {

      this.addVertex(i); 

      switch (i) {
        case 0:
          this.addEdge(i, i + 1);
          this.addEdge(i, i + 8); 
          continue;
        case 7: 
          this.addEdge(i, i - 1);
          this.addEdge(i, i + 8);
          continue;
        case 56:
          this.addEdge(i, i - 8);
          this.addEdge(i, i + 1);
          continue;
        case 63:
          this.addEdge(i, i - 8);
          this.addEdge(i, i - 1); 
          continue;
      }

      if (i >= 57 && i <= 62) {
        this.addEdge(i, i - 8);
        this.addEdge(i, i - 1);
        this.addEdge(i, i + 1);
        continue; 
      }

      if (i % 8 === 0 && i !== 0 && i !== 56) {
        this.addEdge(i, i - 8);
        this.addEdge(i, i + 1);
        this.addEdge(i, i + 8);
        continue;
      }

      if (i >= 1 && i <= 6) {
        this.addEdge(i, i - 1);
        this.addEdge(i, i + 1);
        this.addEdge(i, i + 8);
        continue;
      }

      if (i % 8 === 7 && i !== 7 && i !== 63) {
        this.addEdge(i, i - 8);
        this.addEdge(i, i - 1);
        this.addEdge(i, i + 8);
        continue;
      }

      this.addEdge(i, i - 8);
      this.addEdge(i, i - 1);
      this.addEdge(i, i + 1);
      this.addEdge(i, i + 8);
    } 
  }
}

const chessBoard = new Board();
chessBoard.fillBoard(64); 
console.log(chessBoard.bfs(0));  
console.log(chessBoard); 

/*
chessBoard.addEdge(i, i - 8); //add edge between this square and above square
chessBoard.addEdge(i, i - 1); //add edge between this square and left square
chessBoard.addEdge(i, i + 1); //add edge between this square and right square
chessBoard.addEdge(i, i + 8); //add edge between this square and below square 
*/ 