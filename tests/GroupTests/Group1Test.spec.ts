import{test, expect} from '@playwright/test';

test("Group1-Test case1", async({page}) => {

    console.log("hi I'm Test Case1--Group1");
});
test("Group1-Test case2", async({page}) => {

    console.log("hi I'm Test Case2--Group1");
});
test.only("Group1-Test case3", async({page}) => {

    console.log("hi I'm Test Case3--Group1");
});

test("Group1-Test case4", async({page}) => {

    console.log("hi I'm Test Case4--Group1");
});

test("Group1-Test case5", async({page}) => {

    console.log("hi I'm Test Case5--Group1");
});

test.fail("Group1-Test case6", async({page}) => {
    expect(5).toBe(15);
    //console.log("hi I'm Test Case6--Group1");
});

test("Group1-Test case7", async({page}) => {

    console.log("hi I'm Test Case7--Group1");
});

test.fail("Group1-Test case8", async({page}) => {

   console.log("hi I'm Test Case8--Group1");
   
});

