# Regras de negócio — Espaços

## 1. Objetivo

Os espaços permitem que um usuário organize pessoas e listas em diferentes contextos, como casa, trabalho ou outros grupos.
Um usuário pode participar de vários espaços, e cada espaço possui seus próprios membros e listas compartilhadas.

## 2. Criação de espaços

- Um usuário autenticado pode criar vários espaços.
- Todo espaço deve possuir um nome.
- O usuário que cria o espaço é automaticamente adicionado como seu primeiro membro.

## 3. Membros

- Um espaço pode possuir vários membros.
- Todos os membros possuem os mesmos direitos e permissões.
- Os dados de identificação dos membros devem ser obtidos por meio da tabela `profiles`, sem duplicar informações no relacionamento entre membros e espaços.

## 4. Listas

- Um espaço pode possuir várias listas.
- Todos os membros podem criar listas dentro do espaço.
- As listas pertencem ao espaço, e não ao usuário que as criou.
- Todos os membros do espaço podem acessar e colaborar nas listas.
- O usuário que criou uma lista não possui privilégios especiais sobre ela.

## 5. Entrada e saída de membros

- Um usuário pode sair de um espaço quando desejar.
- Ao sair, perde o acesso às listas daquele espaço.
- A saída de um membro não exclui nem altera as listas existentes.
- O último membro não pode simplesmente sair do espaço. Para encerrá-lo, deverá excluí-lo.

## 6. Exclusão de espaços

- Qualquer membro pode excluir um espaço.
- A exclusão do espaço também deverá excluir suas listas associadas.
- A exclusão não depende de quem criou o espaço.

## 7. Decisões futuras

Os seguintes pontos ainda precisam ser definidos:

- Se espaços excluídos poderão ser recuperados.
- Se listas excluídas terão algum mecanismo de recuperação.
- Como será realizado o compartilhamento de acesso com novos membros.