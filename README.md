# Lista de Compras Inteligente

Aplicativo mobile desenvolvido para simplificar a organização das compras domésticas, permitindo que diferentes pessoas compartilhem e gerenciem listas de compras em tempo real.

A aplicação terá três formas de adicionar produtos: leitura de código de barras, cadastro manual por texto e reconhecimento visual utilizando inteligência artificial.

O desenvolvimento será realizado de forma incremental, priorizando inicialmente as funcionalidades essenciais de gerenciamento e compartilhamento de listas. Os recursos de inteligência artificial serão implementados em uma etapa posterior, após a estabilização das funcionalidades principais.

## Funcionalidades

### Implementação inicial (MVP)

- **Listas compartilhadas:** permite que diferentes membros de uma residência acessem e atualizem uma mesma lista de compras.
- **Cadastro manual:** permite adicionar produtos informando seu nome e quantidade.
- **Leitura de código de barras:** identifica produtos automaticamente através da câmera do dispositivo.
- **Catálogo de produtos:** mantém uma base de produtos genéricos, independente de marcas comerciais.
- **Sincronização em tempo real:** mantém as listas atualizadas entre todos os participantes.
- **Gerenciamento de compras:** permite acompanhar produtos pendentes e já adquiridos.

### Implementações futuras

- **Reconhecimento por IA:** identificação de produtos utilizando a câmera e recursos de visão computacional.
- **Identificação inteligente:** associação dos produtos reconhecidos ao catálogo existente.
- **Sugestões de produtos:** identificação de possíveis correspondências quando o reconhecimento não for conclusivo.

## Tecnologias

- React Native
- Expo
- TypeScript
- Expo Router
- Supabase
- PostgreSQL

## Roadmap de desenvolvimento

### Etapa 1 — Estrutura inicial
- Configuração inicial do projeto.
- Estrutura de navegação e componentes.
- Integração com Supabase.

### Etapa 2 — Usuários e compartilhamento
- Autenticação de usuários.
- Criação e gerenciamento de residências.
- Compartilhamento de residências entre usuários.

### Etapa 3 — Listas de compras
- Criação e gerenciamento de listas.
- Cadastro manual de produtos.
- Catálogo de produtos genéricos.
- Gerenciamento de quantidades e status dos produtos.
- Sincronização em tempo real.

### Etapa 4 — Identificação por código de barras
- Leitura de códigos de barras.
- Consulta ao catálogo de produtos.
- Integração com uma base externa de produtos.
- Cadastro de produtos não encontrados.

### Etapa 5 — Inteligência artificial
- Reconhecimento de produtos através da câmera.
- Integração com serviço de visão computacional.
- Identificação e associação de produtos ao catálogo.
- Tratamento de resultados inconclusivos.

### Etapa 6 — Evolução
- Melhorias de experiência e usabilidade.
- Otimizações de desempenho.
- Funcionalidades adicionais.
- Melhorias de sincronização e funcionamento offline.

## Objetivo

Oferecer uma experiência simples, intuitiva e colaborativa para organizar as compras do dia a dia, reduzindo o esforço de gerenciamento e facilitando a comunicação entre os membros de uma residência.

## Visão do projeto

O projeto busca unir praticidade, colaboração e tecnologia, utilizando recursos de identificação de produtos para tornar o processo de montar uma lista de compras cada vez mais rápido e inteligente.

A implementação será dividida em etapas, garantindo primeiro uma aplicação funcional e estável, antes de incorporar recursos mais avançados de inteligência artificial.
