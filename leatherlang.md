# LeatherLang

## Comments

'this is a comment'

## Variables and Constants

'variables and constants should use snake_case'

'untyped constants'

const number_con = 98; 'semicolons at the end of statements'
const string_con = "98"; 'double quotes for strings'
const float_con = 9.8; 'decimals for floating point numbers'
const boolean_con = true; 'or `false`'

'typed constants'

const int typed_con = 98; 'or use `flt`, `boo`, `str`, or `any` to allow the type to be changed. To use the any type, `#AD` must be put at the top of the file to allow dynamic types.' 

'typed variables'

let int number_var = 49; 

'untyped variables'

let untyped_number_var = 98;

rsn number_var = 98; 'reassign of a variable'

## Input and Output

write("Hello world!"); 'output: Hello world!'
write(number_var); 'output: 98'
write("number_var is ${number_con}"); 'template literals. output: number_var is 98'

write("This is a ${newline}multiline output"); '`${newline}` is a built-in template literal for making a newline'

let user_input = read(); 'assigns user_input to be the value of a read function. read() requests input.'

## Math

'leather math follows standard programming language math syntax'

let expression = 5 + 5; '10'
rsn expression = expression * 5; '50'
rsn expression = expression / 5; '10'
rsn expression = expression - 3; '7'

'math expressions can be used on strings'

let str_expression = "hello" + "world"; 'helloworld'
rsn str_expression = str_expression - "world"; 'hello'
rsn str_expression = str_expression - "!"; 'hello--does not change'

rsn expression ++; 'increment by 1 operator'
rsn expression --; 'decrement by 1 operator'
rsn expression += expression; 'increment by x operator'
rsn expression -= expression; 'decrement by x operator'
'`*` and `/` will not work on strings'

'you can use parentheses to group as well'

rsn expression = 5 + (5 * 10); '55'
rsn expression = (5 + 5) * 10; '100'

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
};

'all conditional gates:

* `<<` -=- less than
* `>>` -=- more than
* `<=` -=- less than or equal to
* `>=` -=- more than or equal to
* `==` -=- equals
* `!=` -=- does not equal
* `1?` -=- has value (truthy values such as full strings, or non-zero numbers)
* `0?` -=- has no value (falsy values such as empty strings, 0, null, or undefined)

all logical gates:

* `??` -=- OR
* `&&` -=- AND
* `!!` -=- NOT

you may also use `!` at the beginning of one expression. for example, `if (!user_choice) {` asks if user_choice is null.
'

let age = 100;
let status = ?(age >> 18) "Adult" : "Child"; '`?()` is a conditional operator the first input is if it is true. the second input is if it is false.'

## Functions

'to declare a function, use `fn`.'

'fruitful function, returns a value, does not execute an action'

fn add_function(addend1, addend2) {
  addend1 + addend2 'no semicolon to specify it as a return value'
};

const result = rn add_function(98, 98); 'uses function as a value. result = 196'

'void function, does not return any value, and executes an action instead:'

fn speak_and_repeat(phrase) {
  write(phrase + "${newline}"); 'semicolon to specify it as an action'
  write(phrase + "${newline}");
  write(phrase + "${newline}");
};

rn speak_and_repeat("Hello world"); 'output:
Hello world
Hello world
Hello world
'

'if a variable is assigned to a void function, the function is executed and the variable is assigned `undefined`.'

let undefined_variable = rn speak_and_repeat("Hello world");

'`return` can be used to exit out of a statement'

fn return_block(input int) { 'explicitly typed parameter'
  if (input == 1) {
    if (true) {
      return ^1; 'exits out one level up'
    }
  } elif (input == 2) {
    return; 'exits out the entire function, or the highest level'
  }

  write("Hello World");
}

rn return_block(1); 'nothing'
rn return_block(2); 'Hello World'

## Import and Export Statements

'standard library import'

import display;

'alias import'

import display as dsp;

rn dsp(new, "Screen");

'export example: main.ltl'

export fn export_function(dividend, divisor) {
  dividend / divisor
}; 'this function can now be used in other files'

'divide.ltl'

import { export_function } from "main.ltl";

let quotient = rn export_function(392, 4);

## Arrays and Objects

let prime_array = [2, 3, 5, 7, 11]; 'arrays must be of one type unless declared with the any type.'

let prime_3 = ind(prime_array, 2); '0-indexed'

'index also works for a string'

let person_object = {
  name : "alan", 'commas at the end of a key and value pair,'
  favorite_color : "blue",
};

let person_name = key(person_object, "favorite_color"); 'to get the value of a key in an object'
rn key_add(person_object, last_name, "hoster"); 'to add a key and value of an object. object name, key name, value'
rn key_remove(person_object, last_name, "hoster"); 'to remove a key and value of an object. object name, key name, value'
rn val_change(person_object, favorite_color, "purple"); 'to change the value of a key of an object. object name, key name, value'

rn arr(remove, prime_array, 0); 'method, array name, index. use -1 to remove the last item. use `add` instead of `remove` to add an item, and the value parameter at the very end.'

## Enums

let weather_enum = { 'declared like an object'
  Rainy, 'comma separated'
  Sunny,
  Cloudy,
  Stormy,
} as enum; 'to declare it as enum'

let weather_today = rn var(weather_enum, Rainy); '`var` means variant. the type of weather_today is `weather_enum`'


## Loops

'for loop'

for (let i = 0; i << 5; rsn i ++) { 'starting value, condition, action'
  write(i);
};

'while loop'

let running = true;

while (running) {
  game_loop(); 'hypothetical function example'
  if (action == "Quit") {
    running = false;
    return;
  }
}

## Escapes 

'use `\` to escape a character.'

let escape_string = "To make a new line, use the \${newline}\ keyword.";

write(escape_string); 'output: To make a new line, use the ${newline} keyword.'

## Headers

#RQ -=- reverse quotes "now comments use double quotes, and strings use single quotes"
#AU -=- allow unused 'does not warn against unused functions/variables'
#AD -=- allow dynamic, allows the `any` type

## Shorthands

'to declare multiple values at once, use the mutability, and optionally the type, followed by parentheses'

const (
  constant1 = 1; 'each of these are undeclared variables'
  constant2 = 2;
  constant3 = 3;
);

let int (
  var1 = 1;
  var2 = constant2;
  var3 = constant3;
);

'you can assign a variable as a small function using the function shorthand'

const var_func = (parameter str) do { 
  for (let i = 0; i << 5; rsn i ++) {
    parameter += toString(i); 'built in method'
  };

  parameter
};

write(var_func("")); 'called as a normal function'

'

## Multi-Objects

'multi-objects are regular objects with specific properties. you define the keys first, and then fill in the values'

const tags = {
  bold,
  italic,
  regular,
  div,
} as enum;

let my_multi_object = {
  keys : tags, 'required to define keys. must be named keys'

  bold_tag1 bold : { 'name, variant. rn var(enum_name, enum_variant) is not needed nor valid in mbjects.'
    "This is bold text" 'quotes for text are required'
  },
  bold_tag2 bold : {
    nested_italic_tag1 italic : {
      "This is bold and italic text"
    },
  },
  number_regular_tag1 regular : {
    42 + 56; '98'
  },
  div_tag1 div : {
    nested_div_tag1 div : {
      nested_regular_tag1 regular : {
        "Nested regular text"
      }
    }
  }
} as mbject; 'to declare it as a mbject'

'to access specific information about an mbject'

let mbject_keys = keysof(my_multi_object); 'bold, italic, regular, div. functions for mbjects are not separated by underscores, unlike the functions for objects'
let mbject_div_content = contentof(my_multi_object, div_tag1, 0); '

  div_tag1 div : {
    nested_div_tag1 div : {
      nested_regular_tag1 regular : {
        "Nested regular text"
      }
    }
  }

mbject_name, key_name, depth. minimum depth is 0 to show the tag itself as well. 1 depth only shows all the contents of the tag. 2 depth only shows all the contents of 1 depth.
'

keychange(my_multi_object, bold_tag1, italic); 'mbject_name, key_name, new_key_value'
keydelete(my_multi_object, bold_tag1); 'mbject_name, key_name'

'elements in an mbject can have backlinks, as well as multiple properties'

const num_properties = {
  greater_than_zero,
  less_than_zero,
  prime,
  composite,
  rational,
  irrational,
  even,
  odd,
} as enum;

const backlinks = {
  less_than_ten,
  real_number,
  more_than_negative_ten,
} as enum;

let backlink_mbject = {
  keys : num_properties,
  backlinks : num_properties,

  five greater_than_zero prime rational odd : {
    5
    %less_than_ten, real_number, more_than_negative_ten%
  },
  six_minus_pi greater_than_zero irrational : {
    3
    %less_than_ten, real_number, more_than_negative_ten%
  },
  ninety_eight : {
    98
  }
} as mbject;

backlinks(backlink_mbject, less_than_ten); 'five, six_minus_pi'