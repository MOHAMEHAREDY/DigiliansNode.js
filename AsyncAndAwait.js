function wait() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("خلصت");
    }, 2000);
  });
}

async function test() {
  console.log("قبل");
  const result = await wait();
  console.log(result);
  console.log("بعد");
}

test();
