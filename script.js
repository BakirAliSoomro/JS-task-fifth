// task (1)

const arr = ["apple","banana","cherry"]
console.log(arr[1]);

// task (2)

let color = ["red","green","blue"]
color.shift()
color.push("yellow")
color.unshift("Purple")
console.log(color);

// task (3)

const calculate = [1,2,3,4,5]
console.log(calculate.length);

// task (4)

const numbers = [1,2,3,4]
const sum = numbers.reduce((acc,cal)=> acc + cal, 0)
console.log(sum);

// task (5)

const number = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]
const evenage = number.filter((num)=> num%2===0)
console.log(evenage);

// task (6)

function reversearray(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    result[i] = arr[arr.length - 1 - i];
  }
  return result 
}
console.log(reversearray([1,2,3,4,5]));

// task (7)

function  remove(arr){
    let unique = []; 
   for(let i = 0; i < arr.length; i++){
       let isduplicate = false;      
       for(let j = 0; j < unique.length; j++){
        if(arr[i] === unique[j]){
            isduplicate = true; 
            break;
        }
       } 
       if(!isduplicate){
        unique[unique.length] = arr[i]; 
       }
   }
   return unique;
}

console.log(remove([1,2,3,2,4,1]));

// task (8)

function flattenarray(num){
    let result = []; 
    for(let i = 0; i < num.length; i++){
     for(let j = 0; j < num[i].length; j++){
        result[result.length] = num[i][j];
     }   
    }
    return result;
}
console.log(flattenarray([[1,2],[3,4],[5]]));

// task (9)

function transpose(matrix){
  let result = [];
  for(let i = 0; i < matrix[0].length; i++){
      result[i] = []; // new row
      for(let j = 0; j < matrix.length; j++){
        result[i][j] = matrix[j][i]
      }

  }
  return result;
}


const  matrix = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
];
console.log(transpose(matrix));

// task (10)

function sortnames(arr){
    for(let i = 0; i < arr.length - 1; i++){
        for(let j = 0; j < arr.length - 1 - i; j++){
            if (arr[j] > arr[j + 1]){
                let temp = arr[j + 1]
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}
console.log(sortnames(["Alice", "Bob", "Charlie", "eve"]));

// task (11)

function find(arr,arr2){
    let reuslt = []
    for(let i = 0; i < arr.length; i++){
        for(let j = 0; j < arr2.length; j++){
            if(arr[i] ===  arr2[j]){
                reuslt[reuslt.length] = arr[i];
                break;
            }
        }
    }

    return reuslt;
}
console.log(find([1,2,3,],[3,4,5]));

// task (12)

function findmissingnumber(arr,start,end){
  let missing = [];
  for(let num = start; num <= end; num++){
    let found = false;
    for(let i = 0; i < arr.length; i++){
        if(arr[i]===num){
            found = true;
            break;
        }
    }
    if(!found){
        missing[missing.length] = num
    }
  }
  return missing
  
}
console.log(findmissingnumber([1, 3 , 5 , 6],1, 6));


