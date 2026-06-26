

let k : string = "";

for(let r : number = 1; r <= 6; r++)
{
   
    for (let c : number = 1; c <= 5 ; c++)
    {
      if ((r+c)%2 == 0)
        {
          k+= "1";  
        }
        else
        {
          k+= "0";
        }
    }
   console.log(k);
   //k+= "\n";
}


// output:
// 1 0 1 0 1
// 0 1 0 1 0
// 1 0 1 0 1
// 0 1 0 1 0
// 1 0 1 0 1
// 0 1 0 1 0