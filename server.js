const http=require('http')

const path=require('path')

const fs=require('fs')

const filePath=path.join(__dirname,"./db/todo.json")

const server=http.createServer((req,res)=>{
  
    const url=new URL(req.url,`http://${req.headers.host}`)
    const id=url.searchParams.get("id")

    //GET all Todos
    if(url.pathname==="/todos" && req.method==="GET"){
      const data=fs.readFileSync(filePath,{encoding:"utf-8"})
      res.writeHead(200,{"content-type":"application/json"})
      res.end(data)
    }


   else if(req.method === "GET" &&
  url.pathname.startsWith("/todos/") &&
  url.pathname.split("/").length === 3){
      const id=url.pathname.split("/")[2]

      const todo=JSON.parse(fs.readFileSync(filePath,{encoding:"utf-8"}))
        const data=todo.find(t=>t.id===Number(id))
        if(!data){
          res.writeHead(404);
          return res.end("Todo not found")
        }
      res.writeHead(200,{"content-type":"application/json"})
      res.end(JSON.stringify(data))
    }


    else if (url.pathname==="/create-todo" && req.method==="POST"){
      let data="";
      req.on("data",(chunk)=>{
           data=data+chunk
      })
      req.on('end',()=>{
          const {title,body}=JSON.parse(data);
                const todos = JSON.parse(fs.readFileSync(filePath, "utf-8"));
                let count=Number(todos[todos.length-1].id);

                const newTodo={
                      id:count+1,
                      title,
                      body,
                      createdAt:new Date().toLocaleString()
                }
                todos.push(newTodo)
            fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));

      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Todo created", newTodo }));

          
      })
    }
else if (
  req.method === "PUT" &&
  url.pathname.startsWith("/todos/") &&
  url.pathname.split("/").length === 3
) {
  const id = Number(url.pathname.split("/")[2]);
  let bodyData = "";

  req.on("data", chunk => {
    bodyData += chunk;
  });

  req.on("end", () => {
    const { title, body } = JSON.parse(bodyData);

    const todos = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    const index = todos.findIndex(t => t.id === id);

    if (index === -1) {
      res.writeHead(404, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ message: "Todo not found" }));
    }

    todos[index] = {
      ...todos[index],
      title,
      body,
      updatedAt: new Date().toLocaleString()
    };

    fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Todo updated successfully",
        todo: todos[index]
      })
    );
  });
}

else if (
  req.method === "DELETE" &&
  url.pathname.startsWith("/todos/") &&
  url.pathname.split("/").length === 3
) {
  const id = Number(url.pathname.split("/")[2]);
  const todos = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  const todoToDelete = todos.find(t => t.id === id);
  if (!todoToDelete) {
    res.writeHead(404, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ message: "Todo not found" }));
  }

  const filteredTodos = todos.filter(t => t.id !== id);
  fs.writeFileSync(filePath, JSON.stringify(filteredTodos, null, 2));

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({
    message: "Todo deleted successfully",
    deletedTodo: todoToDelete
  }));
}

})



server.listen(5000,()=>{
  console.log("Server listening")
})