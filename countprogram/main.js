let count = 0;

document.getElementById("inc").onclick = function () {
    count++;
    console.log(count);
    document.getElementById("Counter").innerText = count;

}
document.getElementById("dec").onclick = function () {
    count--;
    console.log(count);
    document.getElementById("Counter").innerText = count;

}
document.getElementById("res").onclick = function () {

    count = 0;
    console.log(count);
    document.getElementById("Counter").innerText = count;
}