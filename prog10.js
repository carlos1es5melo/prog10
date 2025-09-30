let resposta = document.getElementById('resposta')

function verificarIdade(idade){
    if(idade < 70 && idade > 17){
        return 'Voto obrigatório'
    } else if (idade >= 16 && idade <= 17 ){
        return 'Voto facultativo'
    } else if (idade > 70){
        return 'Voto facultativo'
    } else if(idade < 16 && idade > 0) {
        return 'Você não pode votar'
    } else {
        return 'Idade inválida'
    }


}

function principal(){
    let idade = Number(document.getElementById('idade').value)
    let v = verificarIdade(idade)

    console.log(v)
    console.log(idade)

    resposta.innerHTML = ``
    resposta.innerHTML += `Sua idade é ${idade}<br>`
    resposta.innerHTML += `${v}`
}
