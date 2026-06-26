

let k : string = "";
let count : number = 1;
for(let r : number = 1; r <= 4; r++)
{
   
    for (let c : number = 1; c <= (r+1) ; c++)
    {
      k+=count;
      count++;
    }
   
   k+= "\n";
  
}
   console.log(k);


// output:
// 12
// 345
// 6789
// 1011121314