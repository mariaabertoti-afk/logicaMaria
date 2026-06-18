 function peba(){ 
// ler o numero de vitorias 

   let vitorias = Number (prompt ("Quantas vitórias? "))

 // ler o numero de empates

   let empates =  Number (prompt ("Quantos empates? "))

 // calcular pontos 

   let pontos = vitorias * 3 + empates

 // mostrar resultados 

   alert ("Seu time tem " + pontos)
  } 

 // 2: pe pqueno 

 function pePequeno (){

let qtdPares = Number(prompt("Quantos pares? "))
let precoPar = Number(prompt("Preço de cada par? "))

let total = qtdPares * precoPar 

alert("Valor total R$" + total)

 }

 // 3: guilherme portoes 

  function portoes (){ 

let clt = Number(prompt("Digite a quantidade de devs CLT: "))
let estagiarios = Number(prompt("Digite a quantidade de estagiarios:"))
let pj = Number(prompt("Digite a quantidade de deves PJ: "))

let total = clt + estagiarios + pj 

alert("O total de deves na empressa é de: " + total)

  }

 // 4: projeto 

  function projeto (){

let quantidadeInicial = Number(prompt("Digite a quantidade inicial de laranjas: "))
let quantidadesFinal = Number(prompt("Digite a quantidade fina de laranjas: "))

let vendidas = quantidadeInicial - quantidadesFinal 

alert("foram vendidas " + vendidas + "laranjas no dia>")

  }

  // 5: igreja 

  function igreja (){

    let custosMensais = Number(prompt("Digite os custos mensair da igreja: "))
    let recebidos = Number(prompt("Digite o valor recebido de doações de dízimos no dia: "))

    let faltaPagar = custosMensais - recebidos 

    alert("Falta pagar R$ " + faltaPagar)
  }

  // 6: sálario diario 

  function salarioMensal (){ 

let salarioMensal = Number(prompt("Digite seu salario mensal: "))
let diasTrabalhados = Number(prompt("Digite os dias trabalhados: "))

let valorTotal = salarioMensal + diasTrabalhados 

alert ("Junin recebe R$ " + valorTotal)

  }

  // 7: talles transportes 

  function transportes (){ 

let pesoBalança = Number(prompt("Digite o peso bruto total: "))
let tara = Number(prompt("Digite a tara do caminhão: "))

let pesocarga = pesoBalança - tara

alert("O peso da carga é: " + pesocarga + "kg")

  }

  // 8: candidatos 

  function candidatos (){ 

let n = Number(prompt("Digite o números de vezes que o candidato usou o celular: "))
let chance = (0.1 / (1 + 500 * n)) * 100 

alert ("A chance de aprovação é de: " + chance + "%")

  }

  // segunda lista //  9: preço do frete 

  function precofrete (){ 

let peso = Number(prompt("Digite o peso da carga: (kg) "))
let distancia =  Number(prompt("Digite a distansia (km)"))
let volume = Number(prompt("Digite o volume: "))

let frete = 15 + (2 * peso) + (0.05 * distancia) + (10 * volume)

alert("O valor do frete é de R$: " + frete.toFixed(2))

  }

// segunda lista // 10: faturamento

function faturamento (){

let faturamento = Number(prompt("Digite o faturamento bruto do dia: "))
let premiacoes = Number(prompt("Digite o valor gasto com premiações: "))
let presetes = Number(prompt("Digite o valor gasto com presentes e agrados: "))
let comissoes = Number(prompt("Digite o valor gasto com comissões: "))

let lucro = faturamento - premiacoes - presetes - comissoes

alert("O lucro da Dona Bete foi de R$ " + lucro.toFixed(2))

}

// segunda lista // 11: capitão 

function capitão (){ 


    
}