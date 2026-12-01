export type AlertType = 'primary' | 'secondary' | 'info' | 'danger' | 'warning';


// LABOLATORIUM:
// https://www.typescriptlang.org/docs/

// inny przykład UNION:
type Money = string | number;


// UWAGA
// Typ `any` traktujemy jako coś TYLKO do migacji JS -> TS.
// nie używamy w nowych projektach
// jeśli używamy to tylko "na wchwilę" - jako TODO: refactor.
type AnyMoney = any;


let x: AnyMoney = true;

x = 1;
x = '23';
x = {};
x = [];

// 😭