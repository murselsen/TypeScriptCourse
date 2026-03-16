// string
let text: string = "Hello World";
console.log(text);
console.log(typeof text);

console.log("-------------");

// number
let num: number = 42;
console.log(num);
console.log(typeof num);

console.log("-------------");

// boolean
let isDone: boolean = true;
console.log(isDone);
console.log(typeof isDone);

console.log("-------------");

// undefined
let und: undefined = undefined;
console.log(und);
console.log(typeof und);

console.log("-------------");

// object
let arr: [] = [];
let val2 = null;
let val3 = {};
console.log(arr);
console.log(typeof arr);
console.log(val2);
console.log(typeof val2);
console.log(val3);
console.log(typeof val3);

console.log("-------------");
// any
let val: any = "test";
val = 42; // No error
val = true; // No error
console.log(val);
console.log(typeof val);

console.log("-------------");

// unknown

let unkVal: unknown = "test";
unkVal = 42; // No error
unkVal = true;

console.log(unkVal);

// any vs unknown
let anyVal: any = "test";
anyVal = 42; // No error
anyVal = true;

let anyTestVal: number;
anyTestVal = anyVal; // Hata yok, ancak çalışma zamanı hatalarına yol açabilir

console.log(anyTestVal);

try {
  let unkVal0300 = 300;
  let unknownVal: unknown = unkVal0300;
  unknownVal = 42;
  unknownVal = true;

  //   let unknownTestVal: number;
  //   unknownTestVal = unknownVal; // Hata: 'unknown' türü, 'number' türüne atanamaz
} catch (error) {
  console.error("Error assigning unknown to number:", error);
}

// union type
let unionVal: string | number = "Hello";

console.log(unionVal);

// literal type
let literalVal: "test1" | "test2" | "test3" = "test1";

console.log(literalVal);

// Array --- Array<number> & number[]

//let arr1: number[];
let arr1: Array<number>;

arr1 = [1, 2, 3];

console.log(typeof arr1);

// Interface - type

type IProps = {
  name: string | number;
  age: number;
};

interface IProps2 {
  name: string | number;
  age?: number; // ? age? zorunlu değil
}

let obj: IProps2 | IProps = {
  //   name: "John",
  name: 123,
  age: 30,
};

let arr2: IProps2[] | Array<IProps2> = [
  {
    name: "John",
  },
  {
    name: "Jane",
    age: 25,
  },
];

console.log(typeof obj);
console.log(typeof arr2, arr2);

// Tuple = birden fazla türü içerebilen sabit uzunlukta bir dizi

let exArr: [number, string, boolean];

exArr = [1, "test", true];

console.log(typeof exArr);

// functions

interface AddProps {
  a: number;
  b: number;
}

function add({ a, b }: AddProps): number {
  return a + b;
}

console.log(add({ a: 2, b: 3 })); // 5

const add2 = ({ a, b }: AddProps): void => {
  console.log(a + b);
  //   return a + b;
};

add2({ a: 2, b: 3 }); // 5

const add3 = (a: number, ...arr: number[]): number => {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return a + sum;
};

console.log(add3(1, 2, 3, 4, 5));

// readonly
interface IPropsReadonly {
  readonly name: string;
  age: number;
}

let objReadonly: IPropsReadonly = {
  name: "test",
  age: 10,
};

// objReadonly.name = "test2"; // Hata: 'name' özelliği salt okunurdur ve yalnızca oluşturulurken atanabilir

console.log(objReadonly);

// generic types

type ArrType<T> = {
  //   name: string | number;
  name: T;
};

let arr01: ArrType<string>[] = [
  {
    name: "test", // String türünde bir değer atandı
  },
];
let arr02: ArrType<number>[] = [
  {
    name: 10, // Number türünde bir değer atandı
  },
];

let arr03: ArrType<boolean>[] = [
  {
    name: true, // Boolean türünde bir değer atandı
  },
];

// key of

interface IPropsKeyOf {
  a: string;
  b: string;
  c: string;
}

type IPropsKeyOf2 = keyof IPropsKeyOf; // "a" | "b" | "c"

// mapped types

type Properties = "prop1" | "prop2" | "prop3";

type newType = {
  [key in Properties]: number;
};

type NewType = {
  a: number;
  b: number;
  c: number;
};

// ---------------------------

type Properties2 = {
  id?: number;
  name?: string;
  bio?: string;
};

type MyPartial<T> = {
  [P in keyof T]-?: T[P];
  /*
   * id: number;
   * name: string;
   * bio: string; */

  //[P in keyof T]?: T[P];
  /*
   * id?: number;
   * name?: string;
   * bio?: string; */
};

type newProperties = MyPartial<Properties2>;

// extending types

type Properties3 = {
  id?: number;
  name?: string;
  bio?: string;
};

interface IPropsExtending extends Properties3 {
  // typeleri birleşitirir
  color: string;
}

let objExtending: IPropsExtending = {
  id: 1,
  name: "test",
  bio: "test bio",
  color: "red",
};

console.log(objExtending);

// Utility Types
interface User {
  name: string;
  age: number;
}

// Partial<T> - T türündeki tüm özellikleri *isteğe bağlı* hale getirir
const objUser: Partial<User> = {
  name: "John",
  age: 30,
};

// Required<T> - T türündeki tüm özellikleri *zorunlu* hale getirir
const objUser2: Required<User> = {
  name: "John",
  age: 30,
};
// Readonly<T> - T türündeki tüm özellikleri *salt okunur* hale getirir
const objUser3: Readonly<User> = {
  name: "John",
  age: 30,
};

// objUser3.name = "Jane";

// Pick<T, K> - T türünden K özelliklerini seçer ve yeni bir tür oluşturur
const objUser4: Pick<User, "name"> = {
  name: "John",
};
const objUser41: Pick<User, "name" | "age"> = {
  name: "John",
  age: 30,
};

// Omit<T, K> - T türünden K özelliklerini çıkarır ve yeni bir tür oluşturur
const objUser5: Omit<User, "age"> = {
  name: "John",
};
