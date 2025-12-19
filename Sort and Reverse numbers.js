var points = [20,46,39,15,60];
console.log(points);

function ascending(){
    points.sort(function(a,b){return(a-b)});
    console.log(points);
}

function descending(){
    points.reverse(function(a,b){return(b-a)});
    console.log(points);
}
ascending()
descending()

