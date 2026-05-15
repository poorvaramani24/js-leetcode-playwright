pyramid(5);

function pyramid(num){
  //upper half
    for (let row=0;row<num;row++){
      helper(num-row-1,2*row+1)
    }
    //lower half
    for (let row=num-2;row>=0;row--){
      helper(num-row-1, 2*row+1)
    }
}

function helper(spaces,stars){
      let pattern = "";
        for (let i=0;i<spaces;i++){
             pattern = pattern+" "
        }
        for (let i=0;i<stars;i++){
             pattern = pattern+"*"
        }
        console.log(pattern);
}