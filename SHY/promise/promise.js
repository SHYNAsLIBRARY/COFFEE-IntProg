const promise1 = new Promise(resolve => {
    setTimeout(() => {
        resolve("Promise 1 resolved");
    }, 3000);
});

const promise2 = new Promise(resolve => {
    setTimeout(() => {
        resolve("Task 2 completed");
    }, 2000);
});
const promise3 = new Promise(resolve => {
    setTimeout(() => {
        resolve("Task 3 completed");
    }, 5000);
});

Promise.all([promise1, promise2, promise3])
    // .then((result) => console.log(result))
    // .catch((error) => console.log(error));
    .finally(() => console.log("All promises have been processed"));k 