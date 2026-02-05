function fetchUserData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve({ name: "chaicode", url:"https://chaicode.com"})
    }, 3000);
  })
}

// USING .THEN AND .CATCH
// fetchUserData
// .then()
// .catch()

// USING async and await 

async function getUserData() {
    try{
        console.log("Fetching user data...");
        const userData = await fetchUserData();
        console.log("User data fetched successfully...");

        //Yadi hum userData ko console.log me Backticks `` me likhte hai to data ki jagah object object print hota hai aur jab normal likhate hain to userData print hota hai.
//console.log(`User data: ${userData}`);
console.log("User data: ", userData);
    }
    catch(error){
       // console.log(`Error fetching data {error}`)
       //error ke case me bhi {error} hi print hota hai  
       console.log("Error fetching data", error);
       
    }
}
getUserData();