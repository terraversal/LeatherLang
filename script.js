const var_func = (parameter) => {
  for (let i = 0; i < 5; i++) {
    parameter += i.toString();
  }

  return parameter;
};

console.log(var_func("0"));
