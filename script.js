let atrasos = JSON.parse(localStorage.getItem("atrasos")) || [];

function atualizarTurmas(){

let serie = document.getElementById("serie").value;
let selectTurma = document.getElementById("turma");

selectTurma.innerHTML = "<option value=''>Selecione a turma</option>";

let turmas = [];

if(serie == "1" || serie == "2"){
turmas = ["A","B","C","D","FAR","FDA","FDB","DS"];
}

if(serie == "3"){
turmas = ["A","B","C","FAR","FDA","DS"];
}

turmas.forEach(turma => {

let option = document.createElement("option");
option.value = serie + turma;
option.innerText = serie + turma;

selectTurma.appendChild(option);

});

}

function registrarAtraso(){

let nome = document.getElementById("nome").value;
let turma = document.getElementById("turma").value;
let horario = document.getElementById("horario").value;

if(!nome || !turma || !horario){
alert("Preencha todos os campos!");
return;
}

if(horario <= "07:10"){
alert("Aluno chegou no horário.");
return;
}

let aluno = {
nome: nome,
turma: turma,
horario: horario
};

atrasos.push(aluno);

localStorage.setItem("atrasos", JSON.stringify(atrasos));

atualizarLista();

document.getElementById("nome").value="";
document.getElementById("horario").value="";
}

function atualizarLista(){

let lista = document.getElementById("lista");
lista.innerHTML = "";

atrasos.forEach(aluno => {

lista.innerHTML += `
<tr>
<td>${aluno.nome}</td>
<td>${aluno.turma}</td>
<td>${aluno.horario}</td>
</tr>
`;

});

document.getElementById("total").innerText = atrasos.length;

criarGrafico();
}

function exportarCSV(){

let texto = "Nome,Turma,Horario\n";

atrasos.forEach(a=>{
texto += `${a.nome},${a.turma},${a.horario}\n`;
});

let blob = new Blob([texto], {type:"text/csv"});

let link = document.createElement("a");
link.href = URL.createObjectURL(blob);
link.download = "relatorio.csv";
link.click();
}

let graficoDia;

function criarGrafico(){

let porTurma = {};

atrasos.forEach(a => {

if(!porTurma[a.turma]){
porTurma[a.turma] = 0;
}

porTurma[a.turma]++;

});

if(graficoDia){
graficoDia.destroy();
}

graficoDia = new Chart(document.getElementById("graficoDia"), {
type: "bar",
data: {
labels: Object.keys(porTurma),
datasets: [{
label: "Atrasos por turma",
data: Object.values(porTurma)
}]
}
});

}

window.onload = atualizarLista;