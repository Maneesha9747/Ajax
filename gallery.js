const data = new XMLHttpRequest()

data.open('get', 'https://jsonplaceholder.typicode.com/posts')

data.send()

console.log(data.readyState);


data.onreadystatechange = () => {
    console.log(data.readyState);

    if (data.readyState == 4) {
        if (data.status >= 200 && data.status < 300) {
        //console.log(data.responseText); 

               const photos = JSON.parse(data.responseText)
               console.log(photos);
                
               photos.forEach((item)=>{
                   result. innerHTML +=  
                   ` <div class="col-3">
                   <div class="card p-3 mt-4" style="width: 100%;">
                    
                    <div class="card-body"> 

                        <h5 class="card-title">Title : ${item.title}</h5>
                        <p class="card-text">body : ${item.body}</p>
                            <p class="card-text">albumId : ${item.userId}</p>
                    </div>
                </div>
                </div>` 

               })
            
        }
        else {
            console.log('no response');
        }
    }
    else {
        console.log('no response');

    }
}