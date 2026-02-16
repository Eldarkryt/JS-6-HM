let number = 0;
while (number <= 9) {
     number += 1;
    console.log(number)
}

for (let i = 2; i <= 20; i += 2){
    console.log(i)
}

for (let index = 1; index <= 10; index++){
    console.log(`7 * ${index} = ${7 * index}`)
}

let n = Number(prompt("Введи число (не дуже велике будь ласка) і це число буде називатся n"))
for (let num = 0; num < 1000000; num++){
    if (num >= n) {
        break;
    }
    console.log(num);
}

let noumber = 1;

while (noumber <= 20) {
  if (noumber % 3 === 0) {
    noumber++;
    continue;
  }
  console.log(noumber);
  noumber++;
}