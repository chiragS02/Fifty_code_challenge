
const distanceBwXY = (x1,x2,y1,y2) =>{
    let l1 = x2 -x1;
    let l2 = y2 -y1;
    console.log(Math.sqrt(l1*l1 + l2*l2));
}

distanceBwXY(2,3,4,5);