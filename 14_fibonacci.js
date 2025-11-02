
const fibonacciNum = (n) => {
    let n0 = 0, n1=1,n2=0;
    console.log(n0);
    console.log(n1);
    
    for (let i=2;i <=n; i++){
        n2 = n0+n1;
        console.log(n2);
        n0=n1;
        n1=n2;
    }
}

fibonacciNum(10);