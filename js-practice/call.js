console.log("js 1");

setTimeout(() => {
  console.log("timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("promise me");
});

console.log("js 2");
