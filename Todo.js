// create a instance of the XMLHttpRequest()

const obj = new XMLHttpRequest()

obj.open('get','https://jsonplaceholder.typicode.com/todos') 

obj.send() 

console.log(obj.readyState); 

obj.onreadystatechange = ()=>{
     console.log(obj.readyState); 
    if(obj.readyState == 4){
        if(obj.status>=200 && obj.status <=300){
            //console.log(obj.responseText); 
           
            const todo = JSON.parse(obj.responseText) 
            console.log(todo); 
            
            todo.forEach((item)=>{
                result.innerHTML += `
                <tr>
                                <td>${item.userId}</td>
                                <td>${item.id}</td>
                                <td>${item.title}</td>
                                <td>${item.completed}</td>
                               
                </tr>` 
            })
            
        }
        else{
            console.log('no response');
            
        }
        
    }
    else{
        console.log('no response');
        
    }
    
}
 
