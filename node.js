const fs = require('fs');

const [,, commmed] = process.argv;
const flag = ["-s", "-t"];

switch(commmed){
  case "add": 
    const [,,, title, status= "to-do"] = process.argv;
  
    let todo = JSON.parse(
        fs.readFileSync('Text.json', 'utf-8')
    );

    todo.push({
        title: title,
        id: todo.length ? todo[todo.length - 1].id + 1 : 1,
        status: status
    });

    fs.writeFileSync(
        'Text.json',
        JSON.stringify(todo, null, 2)
    );

    console.log("Todo added successfully");
    break;

    case "list": 
    const[,,, listFlag, statusFilter = "done"] = process.argv;
        let todos = JSON.parse(
            fs.readFileSync('Text.json', 'utf-8')
        );
        console.log(todos.filter(todo => todo.status === statusFilter));
        break;
        

    case "edit":
        const [,,, editFlag, id, Edited] = process.argv;
    
        let todoList = JSON.parse(
            fs.readFileSync('Text.json', 'utf-8')
        );
        let index = todoList.findIndex((item) => item.id == id);
         if(index != -1 && editFlag == "-t"){
        todoList[index].title = Edited;
        fs.writeFileSync('Text.json', JSON.stringify(todoList, null, 2));
        }
        else if(index != -1 && editFlag == "-s"){
        todoList[index].status = Edited;
        fs.writeFileSync('Text.json', JSON.stringify(todoList, null, 2));
        }
        else{
        console.log("Todo not found");
        }
        break;

    case "delete":
         const[,,, deleteId] = process.argv;
        let todoDelete = JSON.parse(fs.readFileSync('Text.json', 'utf-8'));

        let deleteIndex = todoDelete.findIndex((item) => item.id == deleteId);

        if(deleteIndex != -1){
            todoDelete.splice(deleteIndex, 1);

            fs.writeFileSync('Text.json', JSON.stringify(todoDelete, null, 2));
        }else{
        console.log("Todo not found");
        }
        break;

    default:
        console.log("Invalid command");
}


