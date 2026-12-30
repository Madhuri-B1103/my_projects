async function getCompanyUsers(){
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if(!response.ok){
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    return data;
}

async function main() {
    try{
            const userDetails = await getCompanyUsers();
            const name = userDetails.filter(user => user.company.name === "Romaguera-Crona")
                                    .map(user => user.name);
            console.log(name);
            
        }
    catch(error){
        console.log("Failed to fetch details:", error.message);
    }
}

main();