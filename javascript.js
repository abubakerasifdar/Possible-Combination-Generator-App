// 25 line of code 10 line is the logical and other 15 lines is the general line.
document.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
        myFunction();

    }
})
function myFunction() {
    let input = document.getElementById('input').value;
    let result = "";
    // 1. creating the array of all the inputs; 
    let inputarray = input.split(",");
    let leninputarray = inputarray.length - 1;
    console.log(inputarray, "input array hon main ");
    console.log(leninputarray, "len of input array hon main");
    let childloopPattern = "";
    let parentloopPattern = "";
    // 2. creasting all the combinations 
    for (i = 0; i <= leninputarray; i++) {
        for (j = 0; j <= leninputarray; j++) {
            for (k = 0; k <= leninputarray; k++) {
                childloopPattern += inputarray[i] + "" + inputarray[j] + "" + inputarray[k] + ","
            }
        }
        parentloopPattern += childloopPattern + "<br>"
        childloopPattern = ''
    }
    // This is for getting the parent array 
    let parentloopPatternarray = parentloopPattern.split("<br>")
    let lenparentloopPatternarray = parentloopPatternarray.length - 2;
    console.log(parentloopPatternarray, "this is my array");
    console.log(lenparentloopPatternarray, "this is the array elngth ");
    // 3. Single the all the data 
    let mainsingleorientedchildparentarray = ''
    for (let l = 0; l <= lenparentloopPatternarray; l++) {
        // This is for the childs of the parent array getting 
        let parentchildloopPatternarray = parentloopPatternarray[l].split(",");
        let lenparentchildloopPatternarray = parentchildloopPatternarray.length - 2;
        let comparisionresult = '';
        console.log(parentchildloopPatternarray, "ya bacha array ha. ");
        console.log(lenparentchildloopPatternarray, "ya len ha is bacha array ki.");
        // Creating the big array of the childs  
        for (m = 0; m <= lenparentchildloopPatternarray; m++) {
            comparisionresult += parentchildloopPatternarray[m] + ",";
        }
        mainsingleorientedchildparentarray += comparisionresult + "<br>" ;
        console.log(mainsingleorientedchildparentarray, "whole array");
    }
    // 4. Now comparing each and remove the doplicate and give the anwer to user this is the last step 
    let comparr = mainsingleorientedchildparentarray.split(',')
    let lencomp = comparr.length-2;
    let uniqcom = '';
    console.log(comparr, "This is our comparison array");
    console.log(lencomp, "This is our comparison array length");
    // for(let x=0; x<=lencomp; x++){
    //   uniqcom +=  
    // }
    result = mainsingleorientedchildparentarray;
    document.getElementById('output').style.display = "flex";
    document.getElementById('output').innerHTML = result;
}