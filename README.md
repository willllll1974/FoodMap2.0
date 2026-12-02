🍽️ FOODMAP — DOCUMENTAÇÃO DO PROJETO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📍 Plataforma web para pesquisa de alimentos e consulta de estabelecimentos.

📅 Documento atualizado em 06/11/2026.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📑 SUMÁRIO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. 📌 Introdução
2. 🔎 Contextualização do problema
3. 📋 Levantamento de requisitos
4. 🏗️ Metodologia, arquitetura e modelagem do sistema
5. 💻 Arquitetura e tecnologias
6. 🧩 Decisões arquiteturais
7. 🧪 Implementação e validação
8. 🤖 Declaração de uso de inteligência artificial
9. 📈 Histórico de evolução do projeto

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📌 1. INTRODUÇÃO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

O acesso a informações sobre alimentos e estabelecimentos que ofereçam opções adequadas às necessidades individuais pode representar um desafio para os consumidores. Em determinadas situações, a busca exige a consulta a diferentes fontes, dificultando a identificação de produtos específicos e de locais onde estejam disponíveis.

O projeto FoodMap surgiu a partir da observação de uma necessidade real na recepção de um hotel, quando uma pessoa procurava alimentos específicos para alguém com Transtorno do Espectro Autista (TEA). Essa situação despertou a atenção para as dificuldades envolvidas na localização de alimentos que atendam às necessidades particulares de cada indivíduo e motivou a equipe a pensar em uma solução tecnológica para facilitar esse processo.

A partir dessa experiência, o FoodMap foi concebido como uma plataforma web voltada à pesquisa e à localização de alimentos e estabelecimentos. A proposta é permitir que os usuários pesquisem alimentos específicos, consultem informações sobre restaurantes e utilizem filtros relacionados a restrições e preferências alimentares, tornando a busca mais organizada e acessível.

Dessa forma, o projeto busca transformar uma necessidade observada no cotidiano em uma solução tecnológica, aplicando conhecimentos de desenvolvimento de software para facilitar o acesso a informações relevantes e apoiar a tomada de decisão dos usuários.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔎 2. CONTEXTUALIZAÇÃO DO PROBLEMA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A necessidade que motivou o desenvolvimento do FoodMap foi identificada durante uma situação de atendimento na recepção de um hotel. Na ocasião, uma pessoa buscava alimentos específicos para alguém com Transtorno do Espectro Autista (TEA), evidenciando uma dificuldade relacionada à localização de opções alimentares que atendessem àquela necessidade.

A situação levou à reflexão sobre como a ausência de informações centralizadas pode tornar a procura por alimentos específicos mais trabalhosa, especialmente quando é necessário pesquisar produtos e estabelecimentos separadamente.

Diante desse cenário, identificou-se a oportunidade de desenvolver uma plataforma que reunisse informações sobre alimentos e locais onde são oferecidos, disponibilizando mecanismos de pesquisa e filtragem para facilitar a localização de opções conforme os critérios definidos pelo usuário.

Assim, o FoodMap propõe utilizar a tecnologia para tornar essa busca mais prática e organizada, considerando que as necessidades alimentares variam de pessoa para pessoa.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 3. LEVANTAMENTO DE REQUISITOS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3.1. VISÃO GERAL DOS REQUISITOS

O FoodMap é uma plataforma SaaS desenvolvida com o objetivo de facilitar a busca por alimentos e estabelecimentos, oferecendo recursos de pesquisa, filtragem alimentar e consulta às características dos locais disponíveis nos estabelecimentos.

Além de permitir que o usuário encontre alimentos conforme suas necessidades e preferências, a plataforma contempla informações sobre os estabelecimentos e seus espaços, de acordo com os dados cadastrados no sistema.

Dessa forma, o sistema busca reunir informações sobre alimentação e ambiente, permitindo que o usuário considere tanto as opções alimentares disponíveis quanto as características do local que pretende visitar.

3.2. REQUISITOS FUNCIONAIS

Os requisitos funcionais descrevem as operações e os recursos que o sistema deve disponibilizar aos usuários.

• RF01 – Pesquisa de alimentos: o sistema deverá permitir a pesquisa de alimentos específicos por meio de um mecanismo de busca.

• RF02 – Filtros alimentares: o sistema deverá disponibilizar filtros que permitam selecionar restrições e preferências alimentares, auxiliando na identificação de opções compatíveis com os critérios informados.

• RF03 – Consulta de estabelecimentos: o sistema deverá permitir a consulta de estabelecimentos cadastrados e de suas respectivas informações de localização.

• RF04 – Consulta dos espaços disponíveis: o sistema deverá apresentar informações sobre os locais destinados aos clientes dentro dos estabelecimentos, conforme os dados cadastrados.

• RF05 – Seleção da quantidade de assentos: o sistema deverá permitir que o usuário informe a quantidade de assentos desejada para o local que pretende utilizar.

• RF06 – Preferência em relação ao palco de som: o sistema deverá permitir a identificação de áreas próximas ou distantes do palco de som, conforme a disposição do estabelecimento e as informações disponíveis.

• RF07 – Consulta de opções compatíveis: o sistema deverá apresentar informações que auxiliem o usuário a identificar estabelecimentos e opções de espaços compatíveis com os critérios selecionados.

📝 NOTA SOBRE A REVISÃO:

Os requisitos de autenticação de usuários e seleção de local de preferência que constavam na versão anterior foram retirados do levantamento, conforme a revisão realizada pela equipe. Os requisitos restantes foram renumerados.

3.3. REQUISITOS NÃO FUNCIONAIS

Os requisitos não funcionais estabelecem características relacionadas à qualidade e ao funcionamento esperado da plataforma.

• RNF01 – Usabilidade: a interface deverá apresentar os recursos de pesquisa, filtragem e consulta de maneira clara e compreensível.

• RNF02 – Organização das informações: os dados sobre alimentos, estabelecimentos e espaços deverão ser apresentados de forma organizada, facilitando sua consulta.

• RNF03 – Consistência dos dados: as informações exibidas deverão corresponder aos dados cadastrados no sistema, evitando apresentar como disponíveis opções que não estejam registradas.

• RNF04 – Segurança: os mecanismos de acesso e as operações com dados deverão respeitar as permissões definidas para o sistema.

• RNF05 – Responsividade: a interface deverá adaptar-se a diferentes tamanhos de tela, permitindo a utilização em computadores e dispositivos móveis.

3.4. REGRAS DE NEGÓCIO

As regras de negócio definem critérios que deverão orientar o comportamento do sistema.

• RN01: os filtros alimentares deverão considerar os critérios selecionados pelo usuário e as informações cadastradas sobre os alimentos.

• RN02: cada alimento deverá estar associado ao estabelecimento correspondente, permitindo identificar onde a opção alimentar está disponível.

• RN03: a consulta aos espaços deverá considerar as informações cadastradas para cada estabelecimento.

• RN04: a quantidade de assentos desejada deverá ser considerada na apresentação de opções de espaços, de acordo com a capacidade registrada.

• RN05: a preferência por áreas próximas ou distantes do palco de som deverá ser considerada conforme a disposição dos espaços cadastrados.

• RN06: caso não existam opções que atendam a todos os critérios selecionados, o sistema deverá informar a ausência de resultados compatíveis, quando essa funcionalidade estiver implementada.

3.5. CONSIDERAÇÕES SOBRE O LEVANTAMENTO

O levantamento de requisitos do FoodMap considera duas dimensões principais da experiência do usuário: a busca por alimentos compatíveis com suas necessidades e a consulta aos espaços disponíveis nos estabelecimentos.

A integração dessas dimensões pretende facilitar o planejamento da visita, permitindo que o usuário consulte informações relevantes antes de escolher um estabelecimento. A implementação dos requisitos deverá ser acompanhada por testes funcionais e avaliações de usabilidade, a fim de verificar se os recursos atendem às necessidades identificadas.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🏗️ 4. METODOLOGIA, ARQUITETURA E MODELAGEM DO SISTEMA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4.1. METODOLOGIA DE DESENVOLVIMENTO

O desenvolvimento do FoodMap foi organizado por meio da divisão das atividades em tarefas, permitindo que os integrantes da equipe acompanhassem os requisitos, as funcionalidades e as melhorias previstas para o sistema.

O gerenciamento das atividades utiliza o Taiga para registrar e acompanhar as tarefas do projeto, enquanto o GitHub é utilizado para armazenar o código-fonte e manter o histórico das alterações realizadas durante o desenvolvimento.

As atividades são organizadas de acordo com as necessidades identificadas para a plataforma, abrangendo funcionalidades de pesquisa de alimentos, filtros alimentares, consulta de estabelecimentos e informações relacionadas aos espaços disponíveis nesses locais.

Além da implementação das funcionalidades, o processo contempla o registro das decisões técnicas por meio de Architecture Decision Records (ADRs). Esses registros documentam o contexto das decisões, as alternativas consideradas e as consequências das escolhas realizadas, contribuindo para a compreensão e a manutenção da arquitetura do sistema.

4.2. ARQUITETURA DO SISTEMA

A arquitetura atual do FoodMap utiliza React no desenvolvimento da interface web e uma API desenvolvida em C# com ASP.NET Core (.NET 8) para processar as operações do sistema.

A API realiza a comunicação com dois bancos de dados: MySQL, acessado por meio do Entity Framework Core, e MongoDB, acessado pelo driver oficial para .NET. A utilização dos dois bancos atende a necessidades diferentes de organização e persistência das informações.

O MySQL é utilizado para os dados relacionais e cadastrais, como usuários, unidades e endereços. O MongoDB é utilizado para informações alimentares e dados que possuem estrutura documental, como alimentos, ingredientes e atributos utilizados nos filtros.

A separação entre interface, API e persistência permite organizar as responsabilidades de cada parte da aplicação. Essa estrutura também representa uma evolução em relação à arquitetura inicialmente registrada, que mencionava Python e PyMongo.

4.3. MODELAGEM E ORGANIZAÇÃO DOS DADOS

A modelagem do FoodMap considera a necessidade de relacionar alimentos aos estabelecimentos onde são oferecidos e de representar informações que permitam a aplicação dos filtros alimentares.

As ADRs 004 e 006 registram decisões relacionadas ao identificador restauranteId, utilizado como referência para relacionar alimentos e estabelecimentos. A ADR-005 estabelece que os ingredientes sejam armazenados como uma lista no próprio documento do alimento no MongoDB, mantendo essas informações associadas ao item correspondente.

A ADR-007 define a convenção de campos contem_* para representar componentes presentes nos alimentos, incluindo glúten, leite, ovo, soja, amendoim, castanhas, peixe, frutos do mar e gergelim. Esses atributos podem ser utilizados nas consultas para auxiliar a filtragem dos alimentos conforme os critérios selecionados pelo usuário.

Na estrutura atual, os dados relacionais e cadastrais são tratados pelo MySQL, enquanto as informações alimentares e seus atributos documentais são armazenados no MongoDB. Essa organização é registrada também pela ADR-009.

A modelagem deve ser analisada em conjunto com os requisitos funcionais, de modo que a estrutura dos dados corresponda às necessidades de pesquisa e consulta previstas para o FoodMap.

4.4. EVOLUÇÃO DA ESTRUTURA E ORGANIZAÇÃO DO CÓDIGO

Durante o desenvolvimento do FoodMap, foram identificadas necessidades de reorganização da estrutura de dados e do código-fonte para facilitar a evolução da plataforma.

Inicialmente, as empresas eram cadastradas de forma independente, sem um mecanismo de agrupamento que permitisse relacioná-las a um evento, cidade ou outro contexto específico. Essa organização poderia dificultar a administração dos cadastros e a aplicação de filtros conforme o crescimento do sistema.

Como solução, foi desenvolvida uma estrutura de agrupadores, permitindo vincular empresas a contextos determinados. Essa organização contribui para tornar as consultas e a filtragem das informações mais estruturadas, favorecendo a evolução da aplicação sem exigir soluções específicas para cada contexto.

Também foi realizada uma refatoração do código-fonte. A estrutura anterior concentrava diversas responsabilidades em um único arquivo com mais de 1.100 linhas. Para melhorar sua organização, o código foi dividido em arquivos e componentes menores, buscando estabelecer uma separação mais clara de responsabilidades e aplicar princípios de Clean Code.

Essa refatoração teve como objetivos melhorar a legibilidade, facilitar a manutenção e tornar a identificação de problemas mais simples, além de favorecer a implementação de novas funcionalidades.

As mudanças estruturais prepararam a aplicação para a continuidade do desenvolvimento dos recursos relacionados aos produtos alimentares e das interfaces destinadas à apresentação geral do sistema e aos restaurantes. Dessa maneira, a evolução da arquitetura passou a considerar não apenas as funcionalidades existentes, mas também a necessidade de manter uma estrutura organizada e extensível.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💻 5. ARQUITETURA E TECNOLOGIAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5.1. ARQUITETURA DO SISTEMA

A arquitetura atual do FoodMap é composta por uma interface web, uma API e dois bancos de dados com funções distintas.

• Frontend: desenvolvido com React, responsável pela interface e pela interação com o usuário.

• Backend: desenvolvido em C# com ASP.NET Core (.NET 8), responsável pelo processamento das operações e pela disponibilização dos endpoints da API.

• Banco relacional: MySQL, acessado por meio do Entity Framework Core.

• Banco documental: MongoDB, acessado por meio do driver do MongoDB para .NET.

A utilização conjunta do MySQL e do MongoDB caracteriza uma abordagem de persistência poliglota (polyglot persistence), na qual diferentes bancos são utilizados de acordo com as características dos dados e das operações realizadas.

5.2. TECNOLOGIAS UTILIZADAS

As principais tecnologias identificadas na estrutura atual do FoodMap são:

• React: desenvolvimento da interface web por meio de componentes.

• JavaScript e JSX: implementação dos componentes e comportamentos do frontend.

• CSS: estilização e adaptação visual da interface.

• C#: linguagem utilizada no desenvolvimento do backend.

• ASP.NET Core (.NET 8): estrutura utilizada para desenvolver a API.

• Entity Framework Core: ferramenta de mapeamento objeto-relacional utilizada na comunicação com o MySQL.

• MySQL: banco de dados relacional utilizado para informações cadastrais e relacionais.

• MongoDB: banco de dados orientado a documentos utilizado para informações alimentares e atributos flexíveis.

• MongoDB .NET Driver: biblioteca utilizada pela API para acessar o MongoDB.

5.3. PERSISTÊNCIA E ORGANIZAÇÃO DOS DADOS

O FoodMap utiliza MySQL e MongoDB em sua estrutura de persistência. Os bancos não possuem a mesma finalidade: cada um atende a um conjunto de informações de acordo com suas características.

O MySQL é utilizado para dados relacionais e cadastrais, incluindo informações de usuários, unidades e endereços. O acesso é realizado por meio do Entity Framework Core.

O MongoDB é utilizado para informações alimentares e estruturas documentais, como alimentos, ingredientes e atributos utilizados na identificação de componentes e na aplicação dos filtros. A comunicação é realizada por meio do MongoDB .NET Driver.

As decisões de modelagem registradas nas ADRs 004, 005 e 007 continuam relevantes para compreender a organização dos dados alimentares. A ADR-009 registra a adoção da estrutura híbrida com MySQL e MongoDB.

5.4. REGISTRO DAS DECISÕES ARQUITETURAIS

O Caderno de Design reúne decisões tomadas ao longo do desenvolvimento do FoodMap. As primeiras ADRs registram escolhas relacionadas ao React, ao MongoDB, ao PyMongo e à modelagem dos dados.

Com a evolução do projeto, outras decisões passaram a documentar a utilização conjunta do MySQL e do MongoDB, a avaliação sobre o padrão Facade e a atualização da tecnologia do backend.

As decisões anteriores não devem ser apagadas apenas porque a implementação mudou. Quando uma escolha deixa de representar a estrutura atual, seu registro deve ser identificado como histórico ou substituído por uma decisão posterior. Dessa forma, é possível acompanhar como a arquitetura chegou à configuração utilizada na versão atual.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🧩 6. DECISÕES ARQUITETURAIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6.1. REGISTRO DAS DECISÕES ARQUITETURAIS

Durante o desenvolvimento do FoodMap, foram tomadas decisões técnicas para orientar a escolha das tecnologias, a organização dos dados e a relação entre os alimentos e os estabelecimentos cadastrados. Essas decisões foram registradas por meio de Architecture Decision Records (ADRs), documentos que descrevem o contexto de cada escolha, as alternativas consideradas e as consequências das soluções adotadas.

As ADRs são mantidas em arquivos individuais na pasta docs/design/ADRs/. O histórico abaixo apresenta as decisões desde a primeira versão até as alterações mais recentes.

🎨 LEGENDA VISUAL DAS ADRs

🟢 ACEITA / VIGENTE
Decisão adotada e ainda válida para a arquitetura.

🟠 SUBSTITUÍDA / HISTÓRICA
Decisão que registra uma etapa anterior e não representa integralmente a implementação atual.

🟡 ADIADA
Alternativa analisada, mas cuja implementação foi deixada para uma etapa futura.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🟢 ADR-001 — UTILIZAÇÃO DO REACT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Status: 🟢 ACEITA

Contexto:
Era necessário escolher uma tecnologia para desenvolver a interface web do sistema, permitindo organizar os elementos da aplicação e facilitar sua integração com a API.

Decisão:
A equipe optou pelo React para o desenvolvimento do frontend, utilizando componentes reutilizáveis e uma organização modular.

Alternativa considerada:
O padrão MVC foi considerado, mas não foi adotado para a construção da interface web.

Consequências:
A interface passou a ser organizada em componentes, favorecendo a manutenção do código e permitindo maior independência entre a camada de apresentação e a implementação interna da API.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🟢 ADR-002 — UTILIZAÇÃO DO MONGODB
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Status: 🟢 ACEITA

Contexto:
O projeto precisava de uma solução para armazenar informações sobre alimentos e outros dados utilizados pelo sistema.

Decisão:
Foi escolhido o MongoDB, considerando principalmente a familiaridade da equipe com a tecnologia e sua facilidade de utilização.

Consequências:
A modelagem das informações passou a considerar o modelo orientado a documentos do MongoDB, influenciando a forma de organizar os dados e realizar consultas. A tecnologia continua presente na arquitetura atual.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🟠 ADR-003 — UTILIZAÇÃO DO PYMONGO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Status: 🟠 SUBSTITUÍDA PELA ADR-010

Contexto:
Após a escolha do MongoDB, era necessário estabelecer uma forma de comunicação entre a aplicação inicialmente desenvolvida em Python e o banco de dados.

Decisão original:
Foi adotado o PyMongo como biblioteca de comunicação entre Python e MongoDB.

Consequências originais:
A aplicação passou a contar com recursos para realizar consultas, inserções, atualizações e manipulação de documentos armazenados no banco.

Situação atual:
Essa decisão permanece documentada como parte do histórico do projeto. Com a migração do backend para C# e ASP.NET Core (.NET 8), a comunicação com o MongoDB passou a ser realizada pelo MongoDB .NET Driver, conforme registrado na ADR-010.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🟢 ADR-004 — ASSOCIAÇÃO ENTRE ALIMENTOS E RESTAURANTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Status: 🟢 ACEITA

Contexto:
O FoodMap precisava relacionar os alimentos cadastrados aos estabelecimentos responsáveis por disponibilizá-los.

Decisão:
Foi adotado o campo restauranteId como referência para associar um alimento ao restaurante correspondente.

Consequências:
Essa associação permite identificar a qual estabelecimento um alimento está relacionado, contribuindo para a organização dos dados e para as consultas realizadas pelo sistema.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🟢 ADR-005 — ORGANIZAÇÃO DOS INGREDIENTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Status: 🟢 ACEITA

Contexto:
Era necessário definir como os ingredientes seriam armazenados e associados às informações de cada alimento.

Decisão:
Os ingredientes foram organizados como uma lista dentro do próprio documento do alimento no MongoDB.

Consequências:
Essa estrutura mantém os ingredientes associados diretamente ao alimento correspondente, facilitando a consulta e a manipulação dessas informações.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🟢 ADR-006 — CRIAÇÃO DO IDENTIFICADOR RESTAURANTEID
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Status: 🟢 ACEITA

Contexto:
O sistema precisava de uma forma de distinguir os estabelecimentos e estabelecer correspondências entre restaurantes e alimentos.

Decisão:
Foi definido o uso do identificador restauranteId para representar individualmente cada restaurante e permitir sua associação aos alimentos cadastrados.

Alternativas:
O registro original não apresenta uma alternativa específica descartada, pois o identificador foi considerado necessário para a organização e o relacionamento dos dados.

Consequências:
O identificador passou a desempenhar um papel importante no mapeamento dos estabelecimentos e na associação dos alimentos aos respectivos restaurantes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🟢 ADR-007 — REPRESENTAÇÃO DOS COMPONENTES ALIMENTARES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Status: 🟢 ACEITA

Contexto:
O FoodMap precisava representar de maneira padronizada os componentes presentes nos alimentos para viabilizar consultas e filtros relacionados às características alimentares.

Decisão:
A equipe adotou a convenção de nomenclatura contem_*, utilizada para identificar componentes presentes nos alimentos.

Entre os campos registrados estão:

• contem_gluten;
• contem_leite;
• contem_ovo;
• contem_soja;
• contem_amendoim;
• contem_castanhas;
• contem_peixe;
• contem_frutos_do_mar;
• contem_gergelim.

Alternativa considerada:
Também foi avaliada a utilização de campos com nomenclatura negativa, como sem_gluten e sem_leite. A equipe optou pela convenção contem_*.

Consequências:
A padronização permite representar os componentes alimentares de maneira consistente e utilizar essas informações na implementação de consultas e filtros.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🟡 ADR-008 — AVALIAÇÃO DA IMPLEMENTAÇÃO DO PADRÃO FACADE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Status: 🟡 ADIADA

Contexto:
Com a evolução do FoodMap e a utilização conjunta de MySQL e MongoDB, foi considerada a possibilidade de adotar o padrão Facade para simplificar o acesso a operações que possam envolver diferentes fontes de dados.

Problema:
Determinadas funcionalidades podem exigir a coordenação de operações relacionadas a mais de um banco. A adoção de uma camada adicional poderia centralizar essas chamadas, mas também acrescentaria uma abstração à estrutura atual.

Alternativas consideradas:

• Implementar o padrão Facade na versão atual.

• Manter a organização existente e reavaliar o padrão quando houver necessidade concreta de centralizar operações mais complexas.

Decisão:
A implementação do padrão Facade foi adiada. A equipe optou por não acrescentar essa camada neste momento, pois a estrutura atual atende às necessidades identificadas e não foi demonstrada uma necessidade suficiente para justificar a abstração.

Consequências:
A aplicação mantém a organização já existente, evitando complexidade adicional sem benefício comprovado. A possibilidade de adoção do padrão permanece aberta para futuras evoluções.

Possíveis aplicações futuras:
Uma Facade poderia coordenar operações de busca que consultem MySQL e MongoDB ou centralizar fluxos de gerenciamento que precisem atualizar informações em mais de uma fonte. Essas possibilidades são propostas de evolução, não classes ou funcionalidades declaradas como implementadas.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🟢 ADR-009 — IMPLEMENTAÇÃO HÍBRIDA DE BANCOS DE DADOS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Status: 🟢 ACEITA

Contexto:
Ao longo do desenvolvimento, o FoodMap passou a utilizar MySQL e MongoDB na mesma aplicação. A equipe precisava registrar a função de cada banco e organizar a persistência de acordo com as características das informações.

Problema:
Utilizar dois bancos exige definir quais dados pertencem a cada estrutura, evitando duplicidade de responsabilidades e mantendo a comunicação organizada.

Alternativas consideradas:

• Utilizar apenas um banco de dados para todas as informações.

• Manter MySQL e MongoDB, atribuindo responsabilidades diferentes a cada um.

Decisão:
Foi mantida a utilização dos dois bancos de dados. O MySQL é empregado para informações relacionais e cadastrais, enquanto o MongoDB é utilizado para informações alimentares e dados organizados em documentos.

Justificativa:
A abordagem permite utilizar o modelo relacional para informações que exigem relações estruturadas e o modelo documental para dados alimentares que possuem atributos próprios e podem apresentar maior flexibilidade.

Consequências:
A aplicação mantém duas tecnologias de persistência, cada uma com sua forma de configuração, consulta e manutenção. Essa escolha exige atenção à integração entre as fontes, mas permite organizar os dados conforme suas características.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🟢 ADR-010 — ATUALIZAÇÃO DA TECNOLOGIA DO BACKEND
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Status: 🟢 ACEITA

Contexto:
Nas primeiras etapas do desenvolvimento, a documentação registrava o uso de Python e PyMongo no backend. Com a evolução do projeto, a estrutura da API foi modificada e passou a utilizar C# com ASP.NET Core (.NET 8).

Problema:
A documentação anterior já não representava a tecnologia utilizada na versão atual do FoodMap. Era necessário registrar a mudança para manter a correspondência entre o Caderno de Design e o código-fonte.

Alternativas consideradas:

• Manter a estrutura anteriormente documentada, baseada em Python e PyMongo.

• Adotar a estrutura atual, baseada em C# e ASP.NET Core, utilizando o driver do MongoDB para .NET.

Decisão:
A equipe adotou C# com ASP.NET Core (.NET 8) no desenvolvimento do backend. A comunicação com o MongoDB passou a utilizar o MongoDB .NET Driver, substituindo a utilização anteriormente documentada do PyMongo.

Justificativa:
A atualização acompanha a estrutura de backend adotada no desenvolvimento atual e permite que a API e seus mecanismos de acesso aos dados utilizem os recursos do ecossistema .NET.

Consequências:
Foi necessário adaptar o código e revisar os registros que ainda mencionavam Python e PyMongo como tecnologias atuais. A ADR-003 permanece no histórico, enquanto esta decisão registra a tecnologia utilizada na versão atual.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🧪 7. IMPLEMENTAÇÃO E VALIDAÇÃO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7.1. IMPLEMENTAÇÃO DAS FUNCIONALIDADES

A implementação do FoodMap foi direcionada ao desenvolvimento de uma plataforma web para consulta de alimentos e estabelecimentos, considerando as necessidades identificadas durante a concepção do projeto.

Entre as funcionalidades desenvolvidas estão a pesquisa por alimentos, a aplicação de filtros alimentares, a visualização de estabelecimentos e suas localidades e a organização das informações utilizadas nas consultas.

O sistema também conta com uma estrutura de agrupadores, desenvolvida para organizar os estabelecimentos de acordo com seus respectivos contextos, facilitando a organização das informações e a aplicação de filtros.

7.2. TECNOLOGIAS UTILIZADAS NA IMPLEMENTAÇÃO

O frontend do FoodMap foi desenvolvido com React. O backend utiliza C# com ASP.NET Core (.NET 8). Para a persistência dos dados, o sistema utiliza MySQL e MongoDB, com responsabilidades distintas.

O MySQL é acessado por meio do Entity Framework Core e atende aos dados relacionais e cadastrais. O MongoDB é acessado pelo MongoDB .NET Driver e armazena informações alimentares organizadas em documentos.

Essa estrutura representa a configuração tecnológica atual documentada pelas ADRs 009 e 010.

7.3. TESTES E PROCEDIMENTOS DE VALIDAÇÃO

A validação do FoodMap foi realizada por meio de diferentes modalidades de teste, incluindo testes manuais, testes de autenticação, testes de pesquisa, testes de banco de dados, testes de API, testes automatizados e testes com usuários ou colegas.

Os procedimentos tiveram como objetivo verificar o funcionamento das funcionalidades implementadas e sua correspondência com os requisitos definidos para o projeto. Segundo os resultados relatados pela equipe, os testes realizados foram concluídos com êxito, sem identificação de erros relevantes.

Também foram verificadas as operações relacionadas aos bancos de dados e o comportamento das funcionalidades de pesquisa, contribuindo para a avaliação do funcionamento geral da aplicação.

7.4. RESPONSIVIDADE E ADAPTAÇÃO PARA DISPOSITIVOS MÓVEIS

A adaptação para diferentes tamanhos de tela foi considerada durante o desenvolvimento do FoodMap. Para atender a esse requisito, foram utilizadas técnicas de CSS responsivo em conjunto com recursos da interface.

Os testes de responsividade foram realizados em computadores e dispositivos móveis, verificando o comportamento dos elementos da interface, incluindo menus e telas do sistema.

De acordo com os resultados informados pela equipe, os testes de adaptação visual foram concluídos com êxito. Dessa forma, a responsividade integra os aspectos avaliados durante a validação da aplicação.

7.5. DESAFIOS TÉCNICOS E SOLUÇÕES ADOTADAS

Durante o desenvolvimento, a equipe enfrentou desafios relacionados à organização dos estabelecimentos, à estrutura do código, à integração dos bancos de dados e à adaptação da interface para dispositivos móveis.

Um dos problemas identificados foi a ausência de um mecanismo de agrupamento que permitisse associar os estabelecimentos a eventos, cidades ou outros contextos. Para solucionar essa questão, foi desenvolvida uma estrutura de agrupadores, permitindo organizar os cadastros e facilitar a aplicação de filtros.

Outro desafio foi a concentração de diversas responsabilidades em um único arquivo, que ultrapassava 1.100 linhas de código. Como solução, a estrutura foi refatorada e dividida em arquivos e componentes menores, com o objetivo de melhorar a organização, a legibilidade e a manutenção do código.

Também houve uma evolução na tecnologia utilizada no backend. A estrutura anteriormente documentada com Python e PyMongo foi substituída por uma API desenvolvida em C# com ASP.NET Core (.NET 8), utilizando o driver do MongoDB para .NET. Essa mudança foi registrada na ADR-010.

A utilização conjunta do MySQL e do MongoDB também passou a ser documentada de maneira mais específica, esclarecendo a responsabilidade de cada banco na arquitetura atual.

7.6. RESULTADOS OBTIDOS

Os resultados relatados pela equipe indicam que as funcionalidades previstas foram implementadas e atenderam aos requisitos estabelecidos para o projeto. A equipe informou que os testes realizados foram concluídos com êxito, sem a identificação de erros relevantes.

Entre os resultados observados estão o funcionamento dos recursos de pesquisa e filtragem, a organização dos estabelecimentos por meio de agrupadores, a utilização conjunta dos bancos de dados e a adaptação da interface para computadores e dispositivos móveis.

Além do funcionamento das funcionalidades, as alterações estruturais realizadas durante o desenvolvimento contribuíram para melhorar a organização do código e facilitar sua manutenção e evolução.

7.7. SITUAÇÃO ATUAL DO PROJETO

Conforme o levantamento realizado com a equipe, o FoodMap encontra-se em etapa de preparação para apresentação, com as funcionalidades previstas consideradas implementadas e os testes relatados como concluídos com êxito.

Como evidências do funcionamento do sistema, a equipe dispõe da própria aplicação, de registros dos testes realizados, da verificação da adaptação para dispositivos móveis e da verificação das operações nos bancos de dados.

A preparação da apresentação integra as atividades finais relacionadas à entrega do projeto. A elaboração e a revisão da documentação acadêmica também fazem parte desse processo, contribuindo para registrar as funcionalidades, as decisões técnicas, os procedimentos de validação e os resultados alcançados durante o desenvolvimento.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🤖 8. DECLARAÇÃO DE USO DE INTELIGÊNCIA ARTIFICIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Durante o desenvolvimento e a organização da documentação do FoodMap, foram utilizadas ferramentas de inteligência artificial generativa como apoio em atividades de pesquisa, esclarecimento de conceitos técnicos, revisão textual, organização das informações e elaboração de instruções para ferramentas de desenvolvimento.

As ferramentas foram utilizadas como apoio ao trabalho da equipe, não como substitutas da análise técnica ou das decisões arquiteturais. As sugestões produzidas foram consideradas conforme a necessidade do projeto e devem ser conferidas com o código-fonte, os registros da equipe e os resultados dos testes.

As decisões finais sobre tecnologias, implementação, requisitos e validação permanecem sob responsabilidade da equipe de desenvolvimento. A documentação busca registrar as escolhas efetivamente adotadas, distinguindo funcionalidades implementadas, decisões adiadas e possibilidades de evolução.

📝 OBSERVAÇÃO:

Esta declaração descreve o uso de IA como ferramenta de apoio. Caso a instituição ou o professor solicite, a equipe deverá complementar o registro com os nomes das ferramentas utilizadas, as atividades específicas em que foram empregadas e os integrantes responsáveis por sua utilização.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📈 9. HISTÓRICO DE EVOLUÇÃO DO PROJETO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

O FoodMap passou por mudanças desde sua concepção. As decisões foram sendo revistas conforme as necessidades identificadas durante o desenvolvimento e a estrutura técnica foi sendo ajustada.

📍 CONCEPÇÃO
Identificação da dificuldade de localizar alimentos específicos e estabelecimentos que os ofereçam.

🖥️ INTERFACE
Adoção do React para o desenvolvimento do frontend.

🗄️ PERSISTÊNCIA DOCUMENTAL
Adoção do MongoDB e definição de decisões para organizar alimentos, ingredientes e componentes alimentares.

🔗 RELACIONAMENTO DOS DADOS
Definição do identificador restauranteId para associar alimentos e estabelecimentos.

🧩 ORGANIZAÇÃO DOS CADASTROS
Desenvolvimento de agrupadores para relacionar estabelecimentos a contextos específicos.

🔄 PERSISTÊNCIA HÍBRIDA
Incorporação do MySQL à arquitetura, mantendo o MongoDB para dados documentais.

🛠️ REFATORAÇÃO
Divisão de uma estrutura de código concentrada em arquivos e componentes menores.

🟡 AVALIAÇÃO DO FACADE
Análise do padrão e decisão de adiar sua implementação, registrada na ADR-008.

⚙️ ATUALIZAÇÃO DO BACKEND
Adoção de C# com ASP.NET Core (.NET 8) e do MongoDB .NET Driver, registrada na ADR-010.

📚 DOCUMENTAÇÃO
Revisão dos requisitos, atualização da arquitetura, organização das ADRs e declaração do uso de inteligência artificial.

9.1. CONSIDERAÇÕES FINAIS SOBRE A EVOLUÇÃO

A evolução do FoodMap demonstra que a arquitetura do sistema não permaneceu limitada às decisões tomadas no início do projeto. A inclusão de novas tecnologias, a reorganização dos dados e a refatoração do código acompanharam as necessidades identificadas pela equipe.

A documentação foi atualizada para representar a estrutura atual sem apagar o histórico das escolhas anteriores. Dessa forma, as ADRs permitem compreender não apenas quais tecnologias são utilizadas, mas também como e por que determinadas decisões foram mantidas, substituídas ou adiadas.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📘 Documento de apoio ao desenvolvimento e à apresentação acadêmica do projeto FoodMap.

As informações técnicas devem permanecer alinhadas à versão do código-fonte utilizada pela equipe.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
