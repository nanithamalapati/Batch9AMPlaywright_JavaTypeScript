

let k : string = "";

for(let r : number = 10; r >= 1; r--)
{
    for (let c : number = r; c>=1 ; c--)
    {
      k+=c;
    }
    console.log(k);
    k+= "\n";
  
}

// output:10987654321
// 987654321
// 87654321
// 7654321
// 654321
// 54321
// 4321
// 321
// 21
// 1
