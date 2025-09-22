// function hello() {
//     console.log("hello");
// }                           <-- First Way To Use setTimeout, Not Recommended

// setTimeout(hello, 4000);

// console.log("One");
// console.log("Two");

// setTimeout(() => {
//     console.log("Hello");  <-- Preferred And Recommended Way To Use setTimeout
// }, 4000);                  <-- Also How Asyncronous Programming Works

// console.log("Three");
// console.log("Four");

// function sum(a, b){
//     console.log(a+b);
// }

// function calculator(a, b, sumCallback) {
//     sumCallback(a, b);
// }

// calculator(1, 2, sum);     <-- Easier Way

// calculator(1, 2, (a, b) => {
//    console.log(a + b);         <-- Function Can Be Performed Like This, But Previous One Is Easier
//});

// const hello = () => {
//     console.log("hello");
// }

// setTimeout(hello, 8000);

// Nesting:
// let age = 20;
// if(age >= 18) {
//     if(age >= 60) {
//         console.log("Senior");
//     } else {
//         console.log("Middle");
//     }
// } else {
//     console.log("child");
// }

// for(let i=0; i<5; i++) {
//     let str = "";
//     for(let j=0; j<5; j++) {
//         str = str + j
//     }
//     console.log(i, str);
// }
// Nesting ^^^

// Callbacks:
// function getData(dataId, getNextData) {
//     setTimeout(() => {
//         console.log("data", dataId);
//        if (getNextData) {
//          getNextData(); 
//       } 
//    }, 2000);
// }

// // Callback Hell (AKA Bad Thing, Should Not Do, BUT,
// // Doesnt Mean Callback Isnt Useful, Just Not Useful Like This):
// getData(1, () => {
//     console.log("Getting Data2....");
//     getData(2, () => {
//         console.log("Getting Data3....");
//         getData(3, () => {
//             console.log("Getting Data4....");
//             getData(4);
//         });
//     });
// });

// const getPromise = () => {
//    return new promise((resolve, reject) => {
//     console.log("I Promise");
//     resolve("Success");
//     // reject("Error")
//   });
// };

// let promise = getPromise();
// promise.then((res) => {
//     console.log("Promise Fulfilled", res);
// });

// promise.catch((err) => {
//     console.log("Rejected");
// })

// function getData(dataId, getNextData) {
//     return new promise((resolve, reject) => {
//     setTimeout(() => {
//         console.log("data", dataId);
//         resolve("Success");
//        if (getNextData) {
//          getNextData(); 
//      } 
//    }, 5000);
//  })
// }

function asyncFunc1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Data1");
            resolve("Success");
       }, 4000);
   });
}

function asyncFunc2() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Data2");
            resolve("Success");
       }, 4000);
   });
}

// console.log("Fetching Data1....");
// let P1 = asyncFunc1();
// P1.then((res) => {
//     console.log(res);
//     console.log("Fetching Data2....");
//     let P2 = asyncFunc2();
//     P2.then((res) => {});
// });

console.log("Fetching Data1....");
asyncFunc1().then((res) => {
    console.log(res);                      // <-- Simpler Version Of The Above One
    console.log("Fetching Data2....");
    asyncFunc2().then((res) => {});
});

// console.log("Fetching Data2....");
// let P2 = asyncFunc2();
// P2.then((res) => {
//     console.log(res);
// });




