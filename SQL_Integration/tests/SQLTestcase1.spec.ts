import {test, expect} from '@playwright/test';
import {DBCommon} from '../SQLCommondata/commondb';


test.describe("SQL DB Testing -PostgreSQL",  async()=>
{    
  let db : DBCommon;

  test.beforeAll(()=> 
  {
   db = new DBCommon();

  })

  test("Test case on getting Employee Susan data:", async()=>
{
    const Q = "select E.first_name, D.department_name,J.max_salary,L.street_address," 
    +" C.country_id,C.country_name,R.region_name from Employees E, Jobs J,regions R," +
    "locations L, departments D, countries C where E.job_id =J.job_id and " + 
    "E.department_id = D.department_id and D.location_id = L.location_id and " +
    "L.country_id = C.country_id and C.region_id = R.region_id and E.first_name = 'Susan'; "

    const DBoutput= await db.QuerytoBeRun(Q);
    console.log(DBoutput);
} )



})
