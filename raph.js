let nome="speedzn"
let rank=15000

if (rank<=2000) {
    rank="bronze"
}else if (rank<=5000){
    rank="prata"
}else if (rank<=7000) {
    rank="ouro"
}else if (rank<=8000) {
    rank="platina"
}else if (rank<=9000) {
    rank="ascendente"
}else if (rank<=10000) {
    rank="imortal"
}else(rank="radiante")

console.log ("Ola",nome,"seu rank atual e",rank)