async function getData() {
    const response = await fetch('https:\\jsonplaceholder.typicode.com/users');  
    const data = await response.json();
    console.log(data);
}
getData();

async function getData() {
    URL = ('https:\\jsonplaceholder.typicode.com/users');
    try {
        const response = await fetch(URL);
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.log('Error fetching data: ', error);
    }    
}getData();