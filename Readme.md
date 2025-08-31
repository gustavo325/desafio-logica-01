##### Desafio 1 - Mentoria 2.0 (Júlio de Lima)

**Descrição**: Escrever uma função para fazer o cálculo no qual a pessoa tenha que informar o valor da compra e o desconto e retornar o valor final da compra.

**Objetivo:** Praticar os conceitos iniciais aprendidos sobre javascript, lógica de programação e node js.

**Sobre a elaboração das funções:** A função que está sendo testada é a **retornarValorFinalCompra**, que para realização dos cálculos chama outras duas funções **calcularDescontoAbsoluto** e **calcularDescontoPercentual**. Ao realizar a chamada da função o usuário deve passar os seguintes argumentos: Valor do produto, valor do desconto e tipo do desconto (que pode ser **absoluto**, caso o valor do desconto seja em reais e pode ser **percentual**, caso o desconto seja de um valor percentual do produto).

**Tópicos de testes elaborados para o desafio:** 

| Id do teste | Descrição                                                    | Resultado esperado                               |
| ----------- | ------------------------------------------------------------ | ------------------------------------------------ |
| 1           | Produto de R$1.500,00 com desconto percentual de 50%         | deve funcionar (Retorno esperado: 625)           |
| 2           | Produto de R$1.500,00 com desconto percentual de 0%          | deve funcionar (Retorno esperado: 1500)          |
| 3           | Produto de R$1.500,00 com desconto percentual de 100%        | deve funcionar (Retorno esperado: 0)             |
| 4           | Produto de R$1.500,00 com desconto percentual de 101%        | deve falhar (Retorno esperado: mensagem de erro) |
| 5           | Produto de R$1.500,00 com desconto percentual negativo       | deve falhar (Retorno esperado: mensagem de erro) |
| 6           | Produto de R$1.500,00 com desconto absoluto de R$750,00      | deve funcionar (Retorno esperado: 750)           |
| 7           | Produto de R$1.500,00 com desconto absoluto de R$0,00        | deve funcionar (Retorno esperado: 1500)          |
| 8           | Produto de R$1.500,00 com desconto absoluto de R$1.500,00    | deve funcionar (Retorno esperado: 0)             |
| 9           | Produto de R$1.500,00 com desconto absoluto de R$1.600,00    | deve funcionar (Retorno esperado: 0)             |
| 10          | Produto de R$1.500,00 com desconto absoluto negativo (-R$10,00) | deve falhar (Retorno esperado: mensagem de erro) |
| 11          | Produto de R$0,00 com desconto percentual de 50%             | deve falhar (Retorno esperado: mensagem de erro) |

**Nota:** Os tópicos de casos de testes acima foram gerados através de IA generativa, segue o prompt utilizado: 

Objetivo: Elaborar as combinações de testes possíveis com base nas regras e tipos de inputs mencionados abaixo. 
Contexto: Aplicação de calculo de valor final de produto considerando desconto, que pode ser do tipo absoluto (valor na moeda) ou percentual (que deverá ser abatido do valor do produto e não pode ser maior que 100%). 
Regras: Deve somente gerar as possíveis combinações de inputs. 
Exemplo: Produto com valor de R$1.500,00 e desconto do tipo percentual de 50%. 
Formato: Lista.  1 - descrição do que está sendo realizado - deve funcionar 2 - desc do que está sendo realizado - deve falhar