const promise = new Promise ((resolve, reject) => {
    let driver = true;

    if (driver) {
        resolve("Driver has arrived");
    } else {
        reject("declined");
    }
});

promise.then((message) => {
    console.log(message);
}).catch((error) => {
    console.log(error);
});