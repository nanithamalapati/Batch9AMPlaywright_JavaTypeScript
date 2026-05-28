 import{test, expect} from '@playwright/test'

 
 test.beforeAll("Runnig the test before all the test cases run", async()=>{

   console.log("---------Run Before all test cases");

 })
  test.beforeEach("Runnig the test before each test cases run", async()=>{

   console.log("---------Run Before each test cases");
   
 })
  test.afterEach("Runnig the test after each test cases run", async()=>{

   console.log("---------Run after each test cases");
   
 })
  test.afterAll("Runnig the test after all the test cases run", async()=>{

   console.log("---------Run After all test cases");
   
 })

 test("Test cases 1", async()=>{

   console.log("---Test case 1---");
   
 })

 test("Test cases 2", async()=>{

   console.log("---Test case 2---");
   
 })

 test("Test cases 3", async()=>{

   console.log("---Test case 3---");
   
 })

 test("Test cases 4", async()=>{

   console.log("---Test case 4---");
   
 })


 
