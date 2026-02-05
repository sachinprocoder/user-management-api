// --------CALL()-------------
let name = {
    firstName: "Hitesh",
    lastName: "Choudhary",
}

let printFullName = function(hometoen, state) {
    console.log(`${this.firstName} ${this.lastName} from ${hometoen}, ${state} .`);
}

let name2 = {
    firstName: "Sachin",
    lastName: "Tendulkar",
}

// FUNCTION BORROWING 
console.log("Printing using call method");

printFullName.call(name2,"Mumbai","Maharastra");
printFullName.call(name,"Dehradun","Uttarakhand");

// In call method we can pass arguments indivisually comma seperated AND In apply method we pass the arguments in an array like below !!!
//----------APPLY()--------------

console.log("Printing using apply method");
printFullName.apply(name, ["Mumbai","Maharastra"]);

printFullName.apply(name2,["Dehradun","Uttrakhand"]);

//-----------BIND()--------------
//THE DIFFERENCE BETWEEN THE CALL() AND BIND() IS THAT THE BIND METHOD RETURNS A COPY OF THE FUNCTION TO WHICH WE CAN CALL OR INVOKE IN FUTURE  AND THE CALL METHOD INSTANTLY INVOKE THE FUNCTION AND PRINT THE RESULT AND APPLY IS SAME AS CALL().

console.log("Printing using bind method");
let printMyName = printFullName.bind(name,"Dehradun","Uttarakhand" );
printMyName();
