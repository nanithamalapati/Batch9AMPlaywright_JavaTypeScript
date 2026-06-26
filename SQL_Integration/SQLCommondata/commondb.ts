import {Client} from 'pg';
import configdata from '../Configdatabase/mydatabase.json';


export class  DBCommon
{
    async QuerytoBeRun(myquery : string)
    {
        const dbconnect = new Client({
           host : configdata.dbdata.hname,
           port : configdata.dbdata.pnumber,
           user : configdata.dbdata.username,
           password : configdata.dbdata.password,
           database : configdata.dbdata.databasename
        
        })

         await dbconnect.connect();  //connecting to the database
         
         const output = await dbconnect.query(myquery);

         await dbconnect.end();

         return output.rows;

    }

}