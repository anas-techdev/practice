// // const h1 = document.querySelector(".heading1");
// // const h2 = document.querySelector(".heading2");
// // const h3 = document.querySelector(".heading3");
// // const h4 = document.querySelector(".heading4");
// // const h5 = document.querySelector(".heading5");
// // const h6 = document.querySelector(".heading6");
// // const h7 = document.querySelector(".heading7");
// // const h8 = document.querySelector(".heading8");
// // const h9 = document.querySelector(".heading9");
// // const h10 = document.querySelector(".heading10");

// // // pyramid of doom
// // // setTimeout(() => {
// // //   h1.textContent = "One";
// // //   h1.style.color = "violet";
// // //   setTimeout(() => {
// // //     h2.textContent = "two";
// // //     h2.style.color = "purple";
// // //     setTimeout(() => {
// // //       h3.textContent = "three";
// // //       h3.style.color = "red";
// // //       setTimeout(() => {
// // //         h4.textContent = "four";
// // //         h4.style.color = "pink";
// // //         setTimeout(() => {
// // //           h5.textContent = "five";
// // //           h5.style.color = "green";
// // //           setTimeout(() => {
// // //             h6.textContent = "six";
// // //             h6.style.color = "blue";
// // //             setTimeout(() => {
// // //               h7.textContent = "seven";
// // //               h7.style.color = "brown";
// // //             }, 1000);
// // //           }, 3000);
// // //         }, 2000);
// // //       }, 1000);
// // //     }, 2000);
// // //   }, 2000);
// // // }, 1000);
// // function changeText(
// //   element,
// //   text,
// //   color,
// //   time,
// //   onSuccessCallback,
// //   onFailureCallback,
// // ) {
// //   setTimeout(() => {
// //     if (element) {
// //       element.textContent = text;
// //       element.style.color = color;
// //       if (onSuccessCallback) {
// //         onSuccessCallback();
// //       }
// //     } else {
// //       if (onFailureCallback) {
// //         onFailureCallback();
// //       }
// //     }
// //   }, time);
// // }

// // // Pyramid of doom/callback hell

// // changeText(
// //   h1,
// //   "one",
// //   "violet",
// //   1000,
// //   () => {
// //     changeText(
// //       h2,
// //       "two",
// //       "purple",
// //       2000,
// //       () => {
// //         changeText(
// //           h3,
// //           "three",
// //           "red",
// //           1000,
// //           () => {
// //             changeText(
// //               h4,
// //               "four",
// //               "pink",
// //               1000,
// //               () => {
// //                 changeText(
// //                   h5,
// //                   "five",
// //                   "green",
// //                   2000,
// //                   () => {
// //                     changeText(
// //                       h6,
// //                       "six",
// //                       "blue",
// //                       1000,
// //                       () => {
// //                         changeText(
// //                           h7,
// //                           "seven",
// //                           "brown",
// //                           1000,
// //                           () => {
// //                             changeText(
// //                               h8,
// //                               "eight",
// //                               "cyan",
// //                               1000,
// //                               () => {
// //                                 changeText(
// //                                   h9,
// //                                   "nine",
// //                                   "#cda562",
// //                                   1000,
// //                                   () => {
// //                                     changeText(
// //                                       h10,
// //                                       "ten",
// //                                       "orangered",
// //                                       1000,
// //                                       () => {},
// //                                       () => {
// //                                         console.log("Heading10 does not exist");
// //                                       },
// //                                     );
// //                                   },
// //                                   () => {
// //                                     console.log("Heading9 does not exist");
// //                                   },
// //                                 );
// //                               },
// //                               () => {
// //                                 console.log("Heading8 does not exist");
// //                               },
// //                             );
// //                           },
// //                           () => {
// //                             console.log("Heading7 does not exist");
// //                           },
// //                         );
// //                       },
// //                       () => {
// //                         console.log("Heading6 does not exist");
// //                       },
// //                     );
// //                   },
// //                   () => {
// //                     console.log("Heading5 does not exist");
// //                   },
// //                 );
// //               },
// //               () => {
// //                 console.log("Heading4 does not exist");
// //               },
// //             );
// //           },
// //           () => {
// //             console.log("Heading3 does not exist");
// //           },
// //         );
// //       },
// //       () => {
// //         console.log("Heading2 does not exist");
// //       },
// //     );
// //   },
// //   () => {
// //     console.log("Heading1 does not exist");
// //   },
// // );

// // const bucket = ["coffe", "chips", "vegetables", "salt", "rice"];

// // const friedRicePromise = new Promise((resolve, reject) => {
// //   if (
// //     bucket.includes("vegetables") &&
// //     bucket.includes("salt") &&
// //     bucket.includes("rice")
// //   ) {
// //     resolve("Fried Rice");
// //   } else {
// //     reject("couldn't do it ");
// //   }
// // });

// // friedRicePromise
// //   .then((myfriedRice) => {
// //     console.log("lets eat", myfriedRice);
// //   })
// //   .catch((error) => {
// //     console.log(error);
// //   });

// // function returning promise

// // function ricePromise() {
// //   const bucket = ["coffe", "chips", "vegetables", "salt", "rice"];

// //   return new Promise((resolve, reject) => {
// //     if (
// //       bucket.includes("vegetables") &&
// //       bucket.includes("salt") &&
// //       bucket.includes("rice")
// //     ) {
// //       resolve("Fried Rice");
// //     } else {
// //       reject("couldn't do it ");
// //     }
// //   });
// // }
// // ricePromise()
// //   .then((myfriedRice) => {
// //     console.log("lets eat", myfriedRice);
// //   })
// //   .catch((error) => {
// //     console.log(error);
// //   });

// // function myPromise() {
// //   return new Promise((resolve, reject) => {
// //     const value = true;
// //     setTimeout(() => {
// //       if (value) {
// //         resolve();
// //       } else {
// //         reject();
// //       }
// //     }, 2000);
// //   });
// // }

// // myPromise()
// //   .then(() => {
// //     console.log("resolved");
// //   })
// //   .catch(() => {
// //     console.log("rejected");
// //   });

// // const myPromise = Promise.resolve(5);

// // myPromise.then((value) => {
// //   console.log(value);
// // });

// // function myPromise() {
// //   return new Promise((resolve, reject) => {
// //     resolve("foo");
// //   });
// // }
// // myPromise()
// //   .then((value) => {
// //     console.log(value);
// //     value += "bar";
// //     return value;
// //   })
// //   .then((value) => {
// //     console.log(value);
// //   });

// const h1 = document.querySelector(".heading1");
// const h2 = document.querySelector(".heading2");
// const h3 = document.querySelector(".heading");
// const h4 = document.querySelector(".heading4");
// const h5 = document.querySelector(".heading5");
// const h6 = document.querySelector(".heading6");
// const h7 = document.querySelector(".heading7");
// const h8 = document.querySelector(".heading8");
// const h9 = document.querySelector(".heading9");
// const h10 = document.querySelector(".heading10");

// function changeText(element, text, color, time) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (element) {
//         element.textContent = text;
//         element.style.color = color;
//         resolve();
//       } else {
//         reject("element not found");
//       }
//     }, time);
//   });
// }
// // changeText(h1, "one", "red", 1000)
// //   .then(() => {
// //     return changeText(h2, "two", "purple", 1000);
// //   })
// //   .then(() => {
// //    return changeText(h3, "three", "green", 1000);
// //   }).then(() => {
// //    return changeText(h4, "four", "grey", 1000);
// //   }).then(() => {
// //    return changeText(h5, "five", "orange", 1000);
// //   }).then(() => {
// //    return changeText(h6, "six", "pink", 1000);
// //   }).then(() => {
// //    return changeText(h7, "seven", "red", 1000);
// //   }).then(() => {
// //    return changeText(h8, "eight", "blue", 1000);
// //   }).then(() => {
// //    return changeText(h9, "none", "yellow", 1000);
// //   }).then(() => {
// //    return changeText(h10, "ten", "brwon", 1000);
// //   })
// changeText(h1, "one", "red", 1000)
//   .then(() => changeText(h2, "two", "purple", 1000))
//   .then(() => changeText(h3, "three", "green", 1000))
//   .then(() => changeText(h4, "four", "grey", 1000))
//   .then(() => changeText(h5, "five", "orange", 1000))
//   .then(() => changeText(h6, "six", "pink", 1000))
//   .then(() => changeText(h7, "seven", "red", 1000))
//   .then(() => changeText(h8, "eight", "blue", 1000))
//   .then(() => changeText(h9, "none", "yellow", 1000))
//   .then(() => changeText(h10, "ten", "brwon", 1000))
//   .catch((error) => {
//     alert(error);
//   });

// AJAX = asynchronous javascript and xml
