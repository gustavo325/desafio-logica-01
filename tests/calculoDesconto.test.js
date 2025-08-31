const {retornarValorFinalCompra} = require("../src/calculoDesconto.js")

// Teste de desconto

// 1 - Produto R$1.500,00 com desconto percentual de 50% → deve funcionar (Retorno esperado: 625)

const resultado1 = retornarValorFinalCompra(1250, 50, 'percentual')

// 2 - Produto R$1.500,00 com desconto percentual de 0% → deve funcionar (Retorno esperado: 1500)

const resultado2 = retornarValorFinalCompra(1500, 0, 'percentual')

// 3 - Produto R$1.500,00 com desconto percentual de 100% → deve funcionar (Retorno esperado: 0)

const resultado3 = retornarValorFinalCompra(1500, 100, 'percentual')

// 4 - Produto R$1.500,00 com desconto percentual de 101% → deve falhar (Retorno esperado: mensagem de erro)

const resultado4 = retornarValorFinalCompra(1500, 101, 'percentual') 

// 5 - Produto R$1.500,00 com desconto percentual negativo (-10%) → deve falhar (Retorno esperado: mensagem de erro)

const resultado5 = retornarValorFinalCompra(1500, -10, 'percentual')

// 6 - Produto R$1.500,00 com desconto absoluto de R$750,00 → deve funcionar (Retorno esperado: 750)

const resultado6 = retornarValorFinalCompra(1500, 750, 'absoluto')

// 7 - Produto R$1.500,00 com desconto absoluto de R$0,00 → deve funcionar (Retorno esperado: 1500)

const resultado7 = retornarValorFinalCompra(1500, 0, 'absoluto')

// 8 - Produto R$1.500,00 com desconto absoluto de R$1.500,00 → deve funcionar (Retorno esperado: 0)

const resultado8 = retornarValorFinalCompra(1500, 1500, 'absoluto')

// 9 - Produto R$1.500,00 com desconto absoluto de R$1.600,00 → deve funcionar (Retorno esperado: 0)

const resultado9 = retornarValorFinalCompra(1500, 1600, 'absoluto')

// 10 - Produto R$1.500,00 com desconto absoluto negativo (-R$10,00) → deve falhar (Retorno esperado: mensagem de erro)

const resultado10 = retornarValorFinalCompra(1500, -10, 'absoluto')

// 11 - Produto R$0,00 com desconto percentual de 50% → deve falhar (Retorno esperado: mensagem de erro)

const resultado11 = retornarValorFinalCompra(0, 50, 'percentual')

console.log('1-', resultado1, '\n', 
    '2-', resultado2, '\n',
    '3-', resultado3, '\n',
    '4-', resultado4, '\n',
    '5-', resultado5, '\n',
    '6-', resultado6, '\n',
    '7-', resultado7, '\n',
    '8-', resultado8, '\n',
    '9-', resultado9, '\n',
    '10-', resultado10, '\n',
    '11-', resultado11, '\n'
)