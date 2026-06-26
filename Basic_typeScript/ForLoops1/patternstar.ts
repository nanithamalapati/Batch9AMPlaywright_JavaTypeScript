

let k : string = "";

for(let r : number = 1; r <=5; r++)
{
   
    for (let c : number =1; c<=r ; c++)
    {
      k+="*";
        
    }
  
   k+= "\n";
}
 console.log(k);


// output:10987654321
// 1098765432
// 109876543
// 10987654
// 1098765
// 109876
// 10987
// 1098
// 109
// 10
