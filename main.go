package main

import (
	"fmt"
	// "unicode"
	// "unicode/utf8"
)

type TokenType uint8

const (
	TokenIllegal TokenType = iota
	TokenEOF
	TokenIndent
	TokenWhitespace

	TokenNewline
	TokenSemicolon
	TokenAssign

	TokenString
	TokenTemplateLitStart
	TokenTemplateLitEnd

	TokenConst
	TokenLet
	TokenReassign

	TokenInt
	TokenFlt
	TokenStr
	TokenBool
	TokenAny

	TokenFltLit
	TokenIntLit
	TokenStrLit
	TokenBoolLit
	TokenAnyLit

	TokenWrite
	TokenRead

	TokenParenL // (
	TokenParenR // )
	TokenBrackL // [
	TokenBrackR // ]
	TokenBraceL // {
	TokenBraceR // }

	TokenAdd
	TokenSub
	TokenMul
	TokenDiv
	TokenIncrement
	TokenDecrement

	TokenEq
	TokenNeq
	TokenLess
	TokenMore
	TokenLessIn
	TokenMoreIn
	TokenVal
	TokenNoVal

	TokenAnd
	TokenOr
	TokenNot

	TokenCondOp // ?(
	TokenColon

	TokenFn
	TokenRn
	TokenReturn
	TokenCaret

	TokenImport
	TokenExport

	TokenIndex
	TokenKey
	TokenKeyAdd
	TokenKeyRemove
	TokenKeyChange
	TokenArr

	TokenAsEnum

	TokenFor
	TokenWhile
)

type Token struct {
	Type  string
	Value string
}

type Lexer struct {
	input   string
	pos     int
	readPos int
	ch      rune
}

func tokenize() {

}

func main() {
	srcCode := "const number_con = 98;"
	fmt.Println(srcCode)
}
