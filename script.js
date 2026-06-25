const display = document.getElementById("display");

let memoria = 0;

function adicionar(valor){
    display.value += valor;
}

function limpar(){
    display.value = display.value.slice(0, -1);
}

function limparTudo(){
    display.value = "";
}

function calcular(){
    try{
        display.value = eval(display.value);
    }catch{
        display.value = "Erro";
    }
}

function raiz(){
    try{
        display.value = Math.sqrt(eval(display.value));
    }catch{
        display.value = "Erro";
    }
}

function trocarSinal(){
    if(display.value){
        display.value = eval(display.value) * -1;
    }
}

function memoriaAdd(){
    memoria += Number(eval(display.value || 0));
}

function memoriaSub(){
    memoria -= Number(eval(display.value || 0));
}

function memoriaRecall(){
    display.value = memoria;
}