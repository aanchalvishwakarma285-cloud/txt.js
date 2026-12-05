const account_Id = 124343
let account_Email = "aanchal@gmail.com"
var account_Password = "343453"
account_City = "Haidrabad"
let account_State = "South"

// account_Id = 2  // not allowed 

account_Email = "hc@gmail.com"
account_Password = "654443"
account_City = "America"
account_State = "USA"
// console.log(account_Id); 

/* 
prefer not to use var
because of issue in block scope and functional scope
*/

console.table([account_Id, account_Email, account_Password, account_City, account_State])
