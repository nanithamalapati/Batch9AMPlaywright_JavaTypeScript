

let k : string = "";

for(let r : number = 1; r <=10; r++)
{
   
    for (let c : number = 10; c>=r ; c--)
    {
      k+=c;
        
    }
   console.log(k);
   k+= "\n";
}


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
