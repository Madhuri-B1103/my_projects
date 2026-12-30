//Day-8 API - Fetch exercise
 async function getUsers(){
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    console.log("This Response contains: ",response);
    if(!response.ok){
        throw new Error(`HTTP error: ${response.status}`);
    } 
    
    const data = await response.json();
    return data;
 }

 async function main(){
    try{
            const users = await getUsers();
            const userNames = users.map(user => user.name);
            console.log("Users",userNames);
            const gwenCityUsers = users.filter(user => user.address.city === "Gwenborough");
            const gwenUserNames = gwenCityUsers.map(user => user.name);
            console.log("Gwen city User",gwenCityUsers);
            console.log("Gwen name",gwenUserNames);

            // console.log(typeof users);
            // console.log(Array.isArray(users));
        } 
    catch (error){
        console.error("Failed to fetch users:", error.message);
    }    
 }

 main();


