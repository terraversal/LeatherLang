# leather

## Comments

'this is a comment'

## Variables and Constants

'variables and constants use snake_case'

'untyped constants'

const number_con = 98; 'semicolons at the end of statements'
const string_con = "98"; 'double quotes for strings'
const float_con = 9.8; 'decimals for floating point numbers'
const boolean_con = true; 'or `false`'

'typed constants'

const int typed_con = 98; 'or use `flt`, `boo`, `str`, or `any` to allow the type to be changed.' 

'typed variables'

let int number_var = 49; 

'untyped variables'

let untyped_number_var = 98;

reassign number_var = 98; 'reassignment of a variable'

## Input and Output

write("Hello world!"); 'output: Hello world!'
write(number_var); 'output: 98'
write("number_var is ${number_con}"); 'template literals. output: number_var is 98'

write("This is a ${newline}multiline output");

let user_input = read(); 'assigns user_input to be the value of a read function. read() requests input.'

## Math

'leather math follows standard programming language math syntax'

let expression = 5 + 5; '10'
reassign expression = expression * 5; '50'
reassign expression = expression / 5; '10'
reassign expression = expression - 3; '7'

'math expressions can be used on strings'

let str_expression = "hello" + "world"; 'helloworld'
reassign str_expression = str_expression - "world"; 'hello'
reassign str_expression = str_expression - "!"; 'hello--doesn't change'

'`*` and `/` will not work on strings'

## Functions

'to declare a function, use `fn`.'

'fruitful function, returns a value, does not execute an action'

fn add_function(addend1, addend2) {
  addend1 + addend2 'no semicolon to specify it as a return value'
}

const result = rn add_function(98, 98); 'uses function as a value. result = 196'

'void function, does not return any value, and executes an action instead:'

fn speak_and_repeat(phrase) {
  write(phrase${newline}); 'semicolon to specify it as an action'
  write(phrase${newline});
  write(phrase${newline});
}

rn speak_and_repeat("Hello world"); 'output:
Hello world
Hello world
Hello world
'

'if a variable is assigned to a void function, the function is executed and the variable is assigned `undefined`.'

let undefined_variable = rn speak_and_repeat("Hello world");

## If Statements

'example of a full if statement'

let user_choice = read("Pick a number"); 'prompts text while asking for input'
let number = 98;

if (user_choice == null ?? typeof(user_choice) != "int") {
  write("Please enter a valid number");
} elif (user_choice << number) {
  write("Too low");
} elif (user_choice >> number) {
  write("Too high");
} else {
  write("Correct!");
}

'all conditional gates:

* `<<` -=- less than
* `>>` -=- more than
* `<=` -=- less than or equal to
* `>=` -=- more than or equal to
* `==` -=- equals
* `!=` -=- does not equal
* `1?` -=- has value
* `0?` -=- has no value (falsy values such as empty strings, 0, null, or undefined)

all logical gates:

* `??` -=- OR
* `&&` -=- AND
* `!!` -=- NOT
'

let age = 100;
let status = ?(age >> 18) "Adult" : "Child"; '`?()` is a conditional operator the first input is if it is true. the second input is if it is false.'

