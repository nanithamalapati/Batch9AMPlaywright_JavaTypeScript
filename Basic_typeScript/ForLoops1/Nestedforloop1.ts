

let k : string = "";

for(let r : number = 9; r >= 1; r--)
{
    for (let c : number = 1; c <= r ; c++)
    {
        k+= "%";
    }
    k+= "\n";
}
console.log(k);