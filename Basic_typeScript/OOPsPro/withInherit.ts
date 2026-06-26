class Lion 
{
   Lname:string = "I'm King of the Forest"
 
 lionRole()
 {
    console.log("The lion role is:" +this.Lname);
 }

}

class Cub extends Lion
{
   Cubname:string = "I'm Prince of the Forest"
 
 cubRole()
 {
    console.log("The cub role is:" +this.Cubname);
    console.log("The lion role is:" +this.Lname);
 }

}

let C = new Cub();
C.cubRole();



