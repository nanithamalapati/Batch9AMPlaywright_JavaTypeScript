 

 let cardata : string = "My car name is : breezza, My cas symbol is $$$#%, My car No is: UP56789S" ;

 let removeAlpha : string = cardata.replace(/[a-zA-Z]/g, "");
 let removeNum : string = removeAlpha.replace(/[0-9]/g, "");
 let removeAlphaNum : string = cardata.replace(/[0-9a-zA-Z]/g, "")
 let removeSpec : string = cardata.replace(/[^0-9a-zA-Z]/g,"")
 let removecaps : string = cardata.replace(/[A-Z]/g, "");
 let removeSmall : string = cardata.replace(/[a-z]/g, "");
 console.log(removeAlpha);

 console.log(removeNum);

 console.log(removeAlphaNum)

 console.log(removeSpec)

 console.log(removecaps)

 console.log(removeSmall)

