#[allow(dead_code)]
pub enum TokenTypes {
    Identifier(String),
    Assign,
    Semicolon,

    ParenStart,
    ParenEnd,
    BraceStart,
    BraceEnd,
    BracketStart,
    BracketEnd,
    EscapeStart,
    EscapeEnd,
    Comma,

    Const,
    Let,
    Reassign,

    IntLit(i64), // literals are the actual value of a type
    StrLit(String),
    FltLit(f32),
    BoolLit(bool),

    TypeInt,
    TypeStr,
    TypeFlt,
    TypeBool,

    Write,
    Read,

    TempLitStart,
    TempLitEnd,

    Plus,
    Minus,
    Times,
    Divide,
    Increment,
    Decrement,
    AddBy,
    SubBy,

    Fn,
    Rn,

    If,
    Elif,
    Else,

    Less,
    More,
    InclusiveLess,
    InclusiveMore,
    Equals,
    DoesNotEqual,
    HasValue,
    HasNoValue,

    Or,
    And,
    Not,

    ConditionalOperator,
    Colon,

    Import,
    Export,
    As,
    From,

    Index,
    Key,
    KeyAdd,
    KeyRemove,

    While,

    Illegal(char),
    EOF,
}

pub struct Token {
    pub kind: TokenTypes,
    pub line: usize,
    pub column: usize,
}
