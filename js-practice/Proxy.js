const p = {
  fname: "Kartik",
  lname: "Joshi",
  age: 15,
};

const pProxy = new Proxy(p, {
  get(target, prop) {
    if (prop in target) return target[prop];
    return false;
  },

  set(target, prop, value) {
    if (!(prop in target)) throw new Error(`property: ${prop} does not exist`);

    switch (prop) {
      case "fname":
        if (typeof value != "string")
          throw new Error(`first name should be string`);
        break;
      case "lname":
        if (typeof value != "string")
          throw new Error(`last name should be string`);
        break;
      case "age":
        if (typeof value != "number") throw new Error(`age should be a number`);
        if (value <= 0) throw new Error(`age should be greater than 0`);
        break;
    }

    target[prop] = value;
  },
});

pProxy.age = -19;

console.log(pProxy);
