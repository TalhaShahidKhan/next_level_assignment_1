# ব্লগ পোস্ট

### 1. টাইপস্ক্রিপ্ট এ ইনটারফেস এবং টাইপ এর মধ্যে পার্থক্য

- Type alias এবং interface—দুটোই object এর shape বা একটি function এর signature বর্ণনা করতে পারে। কিন্তু Primitive, Union, Tuple ইত্যাদি এর ক্ষেত্রে interface সীমাবদ্ধ। Type alias object ছাড়াও primitive, union, tuple, intersection — সব ধরণের টাইপ define করতে পারে।
- Extensibility এবং Implementation এ দুটির মধ্যে পার্থক্য দেখা যায়।

  - দুটোই extend করা যায়, যদিও syntax ভিন্ন। Type alias এ ইন্টারসেকশন এঁর মাধ্যম এ Extend করা হয়।

  - একটি class interface এবং type alias — দুইটাই implement করতে পারে। তবে একটি সীমাবদ্ধতা আছে। যদি type alias একটি union type হয়, তাহলে class সেটিকে implement করতে পারবে না। কারণ class এবং interface হলো static blueprint, আর union টাইপ হলো বহু কাঠামোর সমষ্টি—যা কোনো class এর পক্ষে অনুসরণ করা সম্ভব নয়।

- Declaration merging হলো interface-এর সবচেয়ে শক্তিশালী বৈশিষ্ট্যগুলোর একটি। কিন্তু type alias এ এই সুবিধা নেই। একই নামের type দুইবার লিখলে সরাসরি error।

- কখন Interface ব্যবহার করা ভালো:

  - Object shape নির্দিষ্ট করতে
  - ভবিষ্যতে কেউ extend করতে চাইতে পারে এমন কাঠামোতে

- কখন Type Alias বেছে নেওয়া উচিত

  - Union, intersection তৈরিতে
  - Function type নির্দিষ্ট করতে

### 5. TypeScript এ union এবং intersection এর ব্যবহার এর উদাহরণ

## Union Type:

Union মানে—একটি ভ্যারিয়েবল একাধিক টাইপের একটা হতে পারে।

```ts
type ID = string | number;

function printID(id: ID) {
  console.log("Your ID is:", id);
}

printID(101);
printID("A-55");
```

## Intersection Type:

Intersection মানে—একাধিক টাইপকে একত্রে যোগ করে সবগুলোর প্রপার্টি ধারণ করে এমন একটি টাইপ তৈরি করা।

```ts
type Person = {
  name: string;
};

type Employee = {
  employeeId: number;
};

type Staff = Person & Employee;

const user: Staff = {
  name: "Rahim",
  employeeId: 123,
};
```
