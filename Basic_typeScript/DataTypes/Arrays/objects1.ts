interface pData
{
  pname : string ,
  page : number,
  pheight: number,
  isfemale: boolean
  paddress: 
  { 
    state : string,
    country : string,
    pin : number

  }
}
   let playerData : pData=
  {
     pname : "Nanitha",
     page : 34,
     pheight : 156,
     isfemale : true,
     paddress:
            {
                state : "Telangana",
                country : "India",
                pin : 500072
            }

  }

  //console.log(playerData);

  playerData.calledAs = "My Name is" ;
   
  playerData.paddress.calledAs = "My City Hyderabad" ;

 // console.log(playerData.calledAs);


  console.log(playerData);





