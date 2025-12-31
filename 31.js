const findValue = (str) => {
  let x = 0;

  const obj = {
    "++x": 1,
    "x++": 1,
    "--x": -1,
    "x--": -1
  };

  for (let char of str) {
    x += obj[char];
  }

  return x;
};

console.log(findValue(["--x", "x++", "x++"])); // 👉 1
