function calcularDescontoAbsoluto(valor_produto, desconto){
    
    if (desconto > valor_produto){
        
        return 0

    }

    else{

    const valor_final = valor_produto - desconto
    return valor_final

    }

}

function calcularDescontoPercentual(valor_produto, valor_percentual){

    if (valor_percentual <= 100){

        const valor_final = valor_produto - (valor_produto * (valor_percentual / 100))
        return valor_final 
    }

    else {

        return 'Erro: digite um valor de desconto menor ou igual à 100.'

    }

}

function retornarValorFinalCompra(valor_produto, valor_desconto, tipo_desconto){
    
    tipo_desconto = tipo_desconto.toLowerCase();

    if (valor_produto <= 0){

        return 'Erro: valor do produto não pode ser 0 ou negativo!'

    }

    else if (valor_desconto < 0){
        
        return 'Erro: desconto não pode ser negativo'

    }

    else if (tipo_desconto == 'absoluto'){

        return calcularDescontoAbsoluto(valor_produto, valor_desconto)

    }

    else if (tipo_desconto == 'percentual'){

        return calcularDescontoPercentual(valor_produto, valor_desconto)

    }

}

module.exports = {

    retornarValorFinalCompra

}