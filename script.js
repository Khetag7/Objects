'use strict'

let data =
{
  parentCategoryFirst:
  {
    name: 'Роберт',
    id: 1,
    childCategory:
    {
      lastName: 'Цховребов',
      age: 28,
      innerCategoryFirst:
      {
        fatherName: 'Игоревич',
        inn: 123213123,
        innerCategorySecond:
        {
          address: 'Доватора 59Д',
          ip: 'Сигул',
          innerCategoryThird:
          {
            isChildren: true,
            childName: 'Альберт'
          },
          innerCategoryFourth:
          {
            pet: 'Гамеш',
            isPet: true
          }
        }
      }
    }
  },
  parentCategorySecond:
  {
    name: 'test',
    id: 3,
    childCategory:
    {
      lastName: 'testov',
      age: 28,
      innerCategoryFirst:
      {
        fatherName: 'testovich',
        inn: 123213123,
        innerCategorySecond:
        {
          address: 'Доватора 59Д1',
          ip: 'Сигул',
          innerCategoryThird:
          {
            isChildren: true,
            childName: 'testik'
          },
          innerCategoryFourth:
          {
            pet: 'Гамеш1',
            isPet: true
          }
        }
      }
    }
  },
  parentCategorySecond:
  {
    name: 'test1',
    id: 2,
    childCategory:
    {
      lastName: 'testov1',
      age: 28,
      innerCategoryFirst:
      {
        fatherName: 'testovich1',
        inn: 123213123,
        innerCategorySecond:
        {
          address: 'Доватора 59Д11',
          ip: 'Сигул',
          innerCategoryThird:
          {
            isChildren: true,
            childName: 'testik1'
          },
          innerCategoryFourth:
          {
            pet: 'Гамеш11',
            isPet: true
          }
        }
      }
    }
  },
}


const result = []

Object.entries(data).forEach(([key, value]) =>
{
	const newObj = 
	{
		name: value.name,
		lastName: value.childCategory.lastName,
		age: value.childCategory.age,
		fatherName: value.childCategory.innerCategoryFirst.fatherName,
		inn: value.childCategory.innerCategoryFirst.inn,
		address: value.childCategory.innerCategoryFirst.innerCategorySecond.address,
		isChildren: value.childCategory.innerCategoryFirst.innerCategorySecond.innerCategoryThird.isChildren,
		childName: value.childCategory.innerCategoryFirst.innerCategorySecond.innerCategoryThird.childName,
		pet: value.childCategory.innerCategoryFirst.innerCategorySecond.innerCategoryFourth.pet,
		isPet: value.childCategory.innerCategoryFirst.innerCategorySecond.innerCategoryFourth.isPet
	}
	result.push(newObj)
})

console.log(result)


// data.entries
// console.log(data.parentCategoryFirst.name)

// childCategory[1,2].innerCategoryFirst[1,2].innerCategorySecond[1,2].innerCategoryThird[1,2].innerCategoryFourth[1,2]


// for (const [key, value] of Object.entries(data.parentCategoryFirst)) {
//   console.log(`${key}: ${value}`);
// }
// for (const [key, value] of Object.entries(data.parentCategoryFirst.childCategory)) {
//   console.log(`${key}: ${value}`);
// }

// Expected output:
// "a: some string"
// "b: 42"
