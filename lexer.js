const TokenType = Object.freeze({
  PAREN_OPEN: "PAREN_OPEN",
  PAREN_CLOSE: "PAREN_CLOSE",

  TYPE_INT: "TYPE_INT",
  TYPE_FLT: "TYPE_FLT",
  TYPE_STR: "TYPE_STR",
  TYPE_TFN: "TYPE_TFN",
  TYPE_ANY: "TYPE_ANY",

  FN_DEF: "FN_DEF",
  END: "END",
  IF_COND: "IF_COND",
  ELSE_COND: "ELSE_COND",
  ELSE: "ELSE",

  ARRAY_START: "ARRAY_START",
  ARRAY_END: "ARRAY_END",

  OP_ADD: "OP_ADD",
  OP_SUB: "OP_SUB",
  OP_MUL: "OP_MUL",
  OP_DIV: "OP_DIV",

  OP_GT: "OP_GT",
  OP_LT: "OP_LT",
  OP_IGT: "OP_IGT",
  OP_ILT: "OP_ILT",
  OP_EQ: "OP_EQ",
  OP_DEQ: "OP_DEQ",
  OP_HV: "OP_HV",
  OP_NV: "OP_NV",

  KW_MOD: "KW_MOD",
  KW_WRITE: "KW_WRITE",
  KW_READ: "KW_READ",
  KW_RN: "KW_RN",
  KW_FN: "KW_FN",
  KW_RETURN: "KW_RETURN",
  KW_WHILE: "KW_WHILE",

  INT_LIT: "INT_LIT",
  FLT_LIT: "FLT_LIT",
  BOOL_TRUE: "BOOL_TRUE",
  BOOL_FALSE: "BOOL_FALSE",
  NULL_LIT: "NULL_LIT",
  STR_LIT: "STR_LIT",

  STRING_START: "STRING_START",
  STRING_END: "STRING_END",

  IDENTIFIER: "IDENTIFIER",
  SEMICOLON: "SEMICOLON",
  COLON: "COLON",
  INCREMENT: "INCREMENT",
  DECREMENT: "DECREMENT",

  GATE_AND: "GATE_AND",
  GATE_NAND: "GATE_NAND",
  GATE_OR: "GATE_OR",
  GATE_NOR: "GATE_NOR",
  GATE_NOT: "GATE_NOT",
  GATE_XOR: "GATE_XOR",

  COMMENT_START: "COMMENT_START",
  COMMENT_END: "COMMENT_END",

  EOF: "EOF",
});

const Tokens = Object.freeze({
  ";": TokenType.SEMICOLON,
  ":": TokenType.COLON,
  "++": TokenType.INCREMENT,
  "--": TokenType.DECREMENT,
  "(": TokenType.PAREN_OPEN,
  ")": TokenType.PAREN_CLOSE,
  "\\": TokenType.STRING_START,
  "/": TokenType.STRING_END,
  "/-": TokenType.COMMENT_START,
  "-/": TokenType.COMMENT_END,
  "true": TokenType.BOOL_TRUE,
  "false": TokenType.BOOL_FALSE,
  "null": TokenType.NULL_LIT,
  "[int]": TokenType.TYPE_INT,
  "[flt]": TokenType.TYPE_FLT,
  "[str]": TokenType.TYPE_STR,
  "[tfn]": TokenType.TYPE_TFN,
  "[any]": TokenType.TYPE_ANY,
  "end": TokenType.END,
  "[ic]": TokenType.IF_COND,
  "[ec]": TokenType.ELSE_COND,
  "[e]": TokenType.ELSE,
  "[as]": TokenType.ARRAY_START,
  "[ae]": TokenType.ARRAY_END,
  "ad": TokenType.OP_ADD,
  "sb": TokenType.OP_SUB,
  "mt": TokenType.OP_MUL,
  "dv": TokenType.OP_DIV,
  "[>>]": TokenType.OP_GT,
  "[<<]": TokenType.OP_LT,
  "[>=]": TokenType.OP_IGT,
  "[<=]": TokenType.OP_ILT,
  "[==]": TokenType.OP_EQ,
  "[!=]": TokenType.OP_DEQ,
  "[1?]": TokenType.OP_HV,
  "[0?]": TokenType.OP_NV,
  "[&&]": TokenType.GATE_AND,
  "[??]": TokenType.GATE_OR,
  "[!!]": TokenType.GATE_NOT,
  "[#?]": TokenType.GATE_XOR,
  "mod": TokenType.KW_MOD,
  "write:": TokenType.KW_WRITE,
  "read": TokenType.KW_READ,
  "return": TokenType.KW_RETURN,
  "rn": TokenType.KW_RN,
  "while": TokenType.KW_WHILE,
});

function token(value, type) {
  return { value, type };
}

function alphabetic(str) {
  isAlpha = (src) => /^[a-zA-Z]+$/.test(src);

  return isAlpha(str);
}

function skip(src) {
  return src === " " || src === "\t" || src === "\r" || src === "\n" || src === "_";
}

function integer(src) {
  const isDigits = (str) => /^\d+$/.test(str);

  return isDigits(src);
}

function tokenize(srcCode) {
  const tokens = [];
  const src = srcCode.split(" ");

  let counter = 0;
  let isString;
  let isParen = false;

  while (src.length > 0) {
    if (src[0] === "\\") {
      tokens.push(token(src.shift(), TokenType.STRING_START));
      isString = true;
    } else if (src[0] === "/") {
      tokens.push(token(src.shift(), TokenType.STRING_END));
      isString = false;
    } else if (src[0] === ";") {
      if (!isString) {
        tokens.push(token(src.shift(), TokenType.SEMICOLON));
      } else {
        tokens.push(token(src.shift(), TokenType.STR_LIT));
        console.log("test");
      }

      isString = false;
    } else if (src[0] === ":" && !isString) {
      tokens.push(token(src.shift(), TokenType.COLON));
      isString = false;
    } else if (src[0] === "++" && !isString) {
      tokens.push(token(src.shift(), TokenType.INCREMENT));
      isString = false;
    } else if (src[0] === "--" && !isString) {
      tokens.push(token(src.shift(), TokenType.DECREMENT));
      isString = false;
    } else if (src[0] === ";" && !isString) {
      tokens.push(token(src.shift(), TokenType.SEMICOLON));
      isString = false;
    } else if (src[0] === "(" && !isString) {
      tokens.push(token(src.shift(), TokenType.PAREN_OPEN));
      isString = false;
      isParen = true;
    } else if (src[0] === ")" && !isString) {
      tokens.push(token(src.shift(), TokenType.PAREN_CLOSE));
      isString = false;
    } else if (alphabetic(src[0])) {
      if (isString) {
        tokens.push(token(src.shift(), TokenType.STR_LIT));
      } else if (!isString) {
        tokens.push(token(src.shift(), TokenType.IDENTIFIER));
      }
    }
  }

  // join at the very end

  console.log(tokens);
  return tokens;
}

const source = "\\ hello ; / ++ ;";
tokenize(source);
