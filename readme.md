# TypeScript Notlari

## Kurulum

- npm install -g typescript
- tsc index.ts

## Temel Tipler

### string

```ts
let text: string = "Hello World";
```

### number

```ts
let num: number = 42;
```

### boolean

```ts
let isDone: boolean = true;
```

### undefined

```ts
let und: undefined = undefined;
```

### object

```ts
let arr: [] = [];
let val2 = null;
let val3 = {};
```

## any ve unknown

### any

```ts
let val: any = "test";
val = 42;
val = true;
```

### unknown

```ts
let unkVal: unknown = "test";
unkVal = 42;
unkVal = true;
```

### any vs unknown

```ts
let anyVal: any = "test";
anyVal = 42;
anyVal = true;

let anyTestVal: number;
anyTestVal = anyVal; // Derleme hatasi vermez
```

`any` turu tip guvenligini gevsetir. `unknown` ise daha guvenlidir; once kontrol edilmeden dogrudan daha ozel bir tipe atanamaz.

```ts
let unknownVal: unknown = 300;
unknownVal = 42;
unknownVal = true;

let unknownTestVal: number;
// unknownTestVal = unknownVal; // Hata: unknown -> number atanamaz
```

## Union ve Literal Type

### Union type

```ts
let unionVal: string | number = "Hello";
```

### Literal type

```ts
let literalVal: "test1" | "test2" | "test3" = "test1";
```

## Diziler (Array)

TypeScript'te dizi tanimlamak icin iki yaygin yontem vardir:

```ts
let arr1: number[];
// veya
let arr2: Array<number>;
```

## Type ve Interface

```ts
type IProps = {
  name: string | number;
  age: number;
};

interface IProps2 {
  name: string | number;
  age?: number;
}

let obj: IProps2 | IProps = {
  name: 123,
  age: 30,
};

let list: IProps2[] | Array<IProps2> = [
  { name: "John" },
  { name: "Jane", age: 25 },
];
```

## Tuple

Tuple, sabit uzunlukta ve sirali tiplerden olusan bir dizi yapisidir.

```ts
let exArr: [number, string, boolean];
exArr = [1, "test", true];
```

## Fonksiyonlar

```ts
interface AddProps {
  a: number;
  b: number;
}

function add({ a, b }: AddProps): number {
  return a + b;
}

const add2 = ({ a, b }: AddProps): void => {
  console.log(a + b);
};

const add3 = (a: number, ...arr: number[]): number => {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return a + sum;
};
```

## Readonly

```ts
interface IPropsReadonly {
  readonly name: string;
  age: number;
}

let objReadonly: IPropsReadonly = {
  name: "test",
  age: 10,
};

// objReadonly.name = "test2"; // Hata
```

## Generic Types

```ts
type ArrType<T> = {
  name: T;
};

let arr01: ArrType<string>[] = [{ name: "test" }];
let arr02: ArrType<number>[] = [{ name: 10 }];
let arr03: ArrType<boolean>[] = [{ name: true }];
```

## keyof

```ts
interface IPropsKeyOf {
  a: string;
  b: string;
  c: string;
}

type IPropsKeyOf2 = keyof IPropsKeyOf; // "a" | "b" | "c"
```

## Mapped Types

```ts
type Properties = "prop1" | "prop2" | "prop3";

type NewMappedType = {
  [key in Properties]: number;
};
```

```ts
type Properties2 = {
  id?: number;
  name?: string;
  bio?: string;
};

type MyPartial<T> = {
  [P in keyof T]-?: T[P];
};

type NewProperties = MyPartial<Properties2>;
```

## Type Extending

```ts
type Properties3 = {
  id?: number;
  name?: string;
  bio?: string;
};

interface IPropsExtending extends Properties3 {
  color: string;
}

let objExtending: IPropsExtending = {
  id: 1,
  name: "test",
  bio: "test bio",
  color: "red",
};
```

## Utility Types

```ts
interface User {
  name: string;
  age: number;
}

const objUser: Partial<User> = {
  name: "John",
  age: 30,
};

const objUser2: Required<User> = {
  name: "John",
  age: 30,
};

const objUser3: Readonly<User> = {
  name: "John",
  age: 30,
};

const objUser4: Pick<User, "name"> = {
  name: "John",
};

const objUser41: Pick<User, "name" | "age"> = {
  name: "John",
  age: 30,
};

const objUser5: Omit<User, "age"> = {
  name: "John",
};
```
