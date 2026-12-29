package main

type TokenType uint8

const (
	ILLEGAL TokenType = iota
	EOF
	IDENTIFIER
	INDENT
	WHITESPACE

	NEWLINE
	SEMICOLON
	ASSIGN
	COMMA

	STRING
	TEMPLATELITSTART
	TEMPLATELITEND

	CONST
	LET
	REASSIGN

	INT
	FLT
	STR
	BOOL
	ANY

	FLTLIT
	INTLIT
	STRLIT
	BOOLLIT
	ANYLIT

	WRITE
	READ

	PARENL // (
	PARENR // )
	BRACKL // [
	BRACKR // ]
	BRACEL // {
	BRACER // }

	ADD
	SUB
	MUL
	DIV
	INCREMENT
	DECREMENT

	EQ
	NEQ
	LESS
	MORE
	LESSIN
	MOREIN
	VAL
	NOVAL

	AND
	OR
	NOT

	CONDOP // ?(
	COLON
	BANG // !

	FN
	RN
	RETURN
	CARET

	IMPORT
	EXPORT
	AS
	FROM

	RQ
	AU
	AD

	INDEX
	KEY
	KEYADD
	KEYREMOVE
	KEYCHANGE
	ARR

	ASENUM
	ASMBJECT

	FOR
	WHILE

	MKEYSOF
	MCONTENTOF
	MKEYCHANGE
	MKEYDELETE

	BACKLINKS
)

type Token struct {
	Type    TokenType
	Literal string
	Line    int
	Column  int
}

type Lexer struct {
	input   []byte
	pos     int
	readPos int
	ch      byte
	line    int
	col     int
}

var keywords = map[string]TokenType{
	"let":        LET,
	"const":      CONST,
	"rsn":        REASSIGN,
	"int":        INT,
	"flt":        FLT,
	"str":        STR,
	"bool":       BOOL,
	"any":        ANY,
	"write":      WRITE,
	"read":       READ,
	"rn":         RN,
	"fn":         FN,
	"return":     RETURN,
	"import":     IMPORT,
	"export":     EXPORT,
	"as":         AS,
	"from":       FROM,
	"#RQ":        RQ,
	"#AU":        AU,
	"#AD":        AD,
	"ind":        INDEX,
	"key":        KEY,
	"key_add":    KEYADD,
	"key_remove": KEYREMOVE,
	"key_change": KEYCHANGE,
	"arr":        ARR,
	"as enum":    ASENUM,
	"as mbject":  ASMBJECT,
	"for":        FOR,
	"while":      WHILE,
	"keysof":     MKEYSOF,
	"contentof":  MCONTENTOF,
	"keychange":  MKEYCHANGE,
	"keydelete":  MKEYDELETE,

	"backlings": BACKLINKS,
}

func New(input []byte) *Lexer {
	l := &Lexer{
		input: input,
		line:  1,
		col:   0,
	}
	l.readChar()
	return l
}

func (l *Lexer) readChar() {
	if l.readPos >= len(l.input) {
		l.ch = 0
	} else {
		l.ch = l.input[l.readPos]
	}
	l.pos = l.readPos
	l.readPos++

	if l.ch == '\n' {
		l.line++
		l.col = 0
	} else {
		l.col++
	}
}

func (l *Lexer) peekChar() byte {
	if l.readPos >= len(l.input) {
		return 0
	}
	return l.input[l.readPos]
}

func LookupIdent(ident string) TokenType {
	if tok, ok := keywords[ident]; ok {
		return tok
	}
	return IDENTIFIER
}

func tokenize(srcCode string) {

}

func main() {
	tokenize("let identifier = zero")
}
