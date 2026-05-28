import{test, expect} from '@playwright/test';

test("Group2-Test case1", async({page}) => {

    console.log("hi I'm Test Case1--Group2");
});
test("Group2-Test case2", async({page}) => {

    console.log("hi I'm Test Case2--Group2");
});
test.fixme("Group2-Test case3", async({page}) => {

    console.log("hi I'm Test Case3--Group2");
});

test("Group2-Test case4", async({page}) => {

    console.log("hi I'm Test Case4--Group2");
});

test("Group2-Test case5", async({page}) => {

    console.log("hi I'm Test Case5--Group2");
});

test.fail("Group2-Test case6", async({page}) => {
    expect(5).toBe(15);
    //console.log("hi I'm Test Case6--Group2");
});

test("Group2-Test case7", async({page}) => {

    console.log("hi I'm Test Case7--Group2");
});

test.fail("Group2-Test case8", async({page}) => {

   console.log("hi I'm Test Case8--Group2");
   
});