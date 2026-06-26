class Lion 
{
   Lname:String = "I'm King of the Forest"
 
 lionRole()
 {
    console.log("The lion role is:" +this.Lname);
 }

}

class Cub 
{
   Cubname:String = "I'm Prince of the Forest"
 
 cubRole()
 {
    console.log("The cub role is:" +this.Cubname);
 }

}

let L = new Lion();
L.lionRole();


let C= new Cub();
C.cubRole();

