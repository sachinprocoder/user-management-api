// -----STRUCTURE OF PROMISE -------
/*
function fetchData (){
    return new promise((para1,para2)=> {

    })
}
*/

function fetchData () {
    return new Promise((resolve, reject) => {
        setTimeout(() =>{
            let success = true;
            if (success){
                resolve("Data fetched successfully")
            }
                else{
                    reject("Error fetching Data");
                }
        }, 3000);
    });
}

fetchData()
     .then((data) => {
        console.log(data);
      // return data.toLowerCase() 
     })
     //.then((data)=>console.log(data))
     .catch((error)=>console.error(error));
    