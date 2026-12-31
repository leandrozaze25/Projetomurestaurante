# Wireframes simples - Raízes do Nordeste

Objetivo: mostrar a organização das telas sem desenho complexo. No documento final, estes quadros viram figuras simples de baixa fidelidade para mobile, desktop e totem.

## Telas principais

1. Início / escolha da unidade e do canal
2. Cardápio da unidade
3. Detalhe do item
4. Carrinho e revisão
5. Visitante ou login + aviso de pontos
6. Consentimento LGPD
7. Pagamento Pix/cartão simulado
8. Confirmação e status do pedido
9. Fila da cozinha/atendente
10. Gerente/matriz: indicadores e auditoria

## Mobile - cardápio

```text
+------------------------------+
| Raízes do Nordeste  Carrinho |
+------------------------------+
| Unidade: [Recife - Matriz v] |
| Canal:   [Aplicativo      v] |
+------------------------------+
| Cuscuz recheado     R$ 18,90 |
| [Adicionar]                  |
+------------------------------+
| Tapioca             R$ 22,90 |
| [Adicionar]                  |
+------------------------------+
| Canjica junina      R$ 11,90 |
| Item sazonal [Adicionar]     |
+------------------------------+
```

## Desktop / totem - cardápio

```text
+----------------------------------------------------------------+
| Raízes do Nordeste                                  Carrinho   |
+----------------------------------------------------------------+
| Unidade: [Recife - Matriz v]   Canal: [Totem v]                |
+-------------------+-------------------+------------------------+
| Cuscuz recheado   | Tapioca           | Bolo de macaxeira      |
| R$ 18,90          | R$ 22,90          | R$ 9,90                |
| [Adicionar]       | [Adicionar]       | [Adicionar]            |
+-------------------+-------------------+------------------------+
```

## Mobile - pagamento

```text
+------------------------------+
| Pagamento                    |
+------------------------------+
| Pedido #1234                 |
| Unidade: Recife - Matriz     |
| Total: R$ 41,80              |
|                              |
| ( ) Pix                      |
| ( ) Cartão                   |
|                              |
| [Confirmar pagamento]        |
| Aguardando confirmação...    |
+------------------------------+
```

## Desktop - gerente/matriz

```text
+----------------------------------------------------------------+
| Gerente / Matriz                                               |
+-------------------+-------------------+------------------------+
| Vendas do dia     | Pedidos           | Itens indisponíveis    |
| R$ 0.000,00       | 000               | 0                      |
+-------------------+-------------------+------------------------+
| Auditoria: cancelamentos, descontos e ajustes                  |
| Data/hora | Unidade | Usuário | Tipo | Motivo                  |
+----------------------------------------------------------------+
```
