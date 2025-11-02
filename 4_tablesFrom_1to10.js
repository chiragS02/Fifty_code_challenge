
const tables = (n) => {
    for(var i=1; i<= 10; i++){
        const row= n + " * " + i + " = " + n*i;
        console.log(row);
        
    }
}

for (let index = 1; index <= 10; index++) {
  tables(index);
  console.log('');
}