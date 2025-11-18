function formatValue(
  value: string | number | boolean
): string | number | boolean {
  if (
    typeof value !== "string" &&
    typeof value !== "number" &&
    typeof value !== "boolean"
  ) {
    throw new Error("Invalid type");
  } else if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else if (typeof value === "boolean") {
    return !value;
  }
  return value;
}

function getLength(item: string | any[]): number {
  if (typeof item !== "string" && !Array.isArray(item)) {
    throw new Error("Invalid type");
  } else if (typeof item === "string") {
    return item.length;
  } else if (Array.isArray(item)) {
    return item.length;
  }
  return 0;
}

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

function filterByRating(
  item: Array<{ title: string; rating: number }>
): Array<{ title: string; rating: number }> {
  return item.filter((i) => i.rating >= 4.0);
}

function filterActiveUsers(
  users: Array<{ id: number; name: string; email: string; isActive: boolean }>
): Array<{ id: number; name: string; email: string; isActive: boolean }> {
  if (!Array.isArray(users)) {
    throw new Error("Invalid input");
  }
  return users.filter((user) => user.isActive);
}

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(book: Book): string {
  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${
      book.publishedYear
    }, Available: ${book.isAvailable ? "Yes" : "No"}`
  );
}

function getUniqueValues(
  array1: (string | number)[],
  array2: (string | number)[]
): (string | number)[] {
  if (!Array.isArray(array1) || !Array.isArray(array2)) {
    throw new Error("Invalid input");
  }
  const result: (string | number)[] = [];
  function isInArray(value: string | number): boolean {
    for (let i = 0; i < result.length; i++) {
      if (result[i] === value) {
        return true;
      }
    }
    return false;
  }
  for (let i = 0; i < array1.length; i++) {
    const value: string | number = array1[i];
    if (!isInArray(value)) {
      result[result.length] = value;
    }
  }
  for (let j = 0; j < array2.length; j++) {
    const value: string | number = array2[j];
    if (!isInArray(value)) {
      result[result.length] = value;
    }
  }

  return result;
}

function calculateTotalPrice(
  products: Array<{
    name: string;
    price: number;
    quantity: number;
    discount?: number;
  }>
): number {
  if (!Array.isArray(products)) {
    throw new Error("Invalid input");
  }
  const result = products.reduce((total, product) => {
    const discount = product.discount ? product.discount : 0;
    return (
      total +
      (product.price - (product.price * discount) / 100) * product.quantity
    );
  }, 0);
  return Number(result.toFixed(2));
}
