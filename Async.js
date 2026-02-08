function getProduct(){
    let xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function(){
        if(xhr.readyState == 4 && xhr.status == 200){
            let res = xhr.responseText;
            console.log(res);
        }
    }

    let url = "https://reqres.in/api/products/1";
    xhr.open("get", url, File);    //MAKE IT RUN AS A SYNC
    xhr.send;

    console.log("this is alert after ajax call");
    
};

getProduct();
