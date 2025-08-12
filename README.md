# comandos

- npm init // cria o package.json para iniciar um projeto node
- npm i nome_pacote // instala um pacote especifico
- npm install ou n´pm i // instala todos os pacotes do package.json

NPM (node package manager = gerenciador de pacote do node)

o que é node?

um ambiente que excuta nossos scripts no terminal, máquina, localhost ou servidor

- get= obter dados da api
- post= inserir dados no sistema
- delete= deletar

# comandos git

- git init (inicia o git com uma pasta)
- git remote add origin _url_do_github_// vincula meu projeto local ao repositório do github

(configura usuário e email do git na maquina)
git config --global user.name "..."
git config --global user.email "..."




# tópicos importantes
- o que é frameworks?
( conjunto de recursos ou ferramentas para resolver um problema/criar uma determinada solução)


- o que é javascript
(Linguagem de programação)


- o que é node.js?
(ambiente que roda o javascript -- roda no terminal)


- o que é express?
(um framework que constroi a api backend)

- protocolo http
(cuida das regras da web, especifica as requisiçoes e respostas da web)

- métodos http (GET, POST, PUT, PATCH, DELETE)

get = usado para obter dados da api
post = criar determinados dados (ex. usuarios)
put = editar dados
patch =
delete = 

-Como mudar o formato de importação/exportação de require para import
(adicionar no package.json a prioridade type: "module")
-- watch (parametro para rodar um js em modo dev, que permite rodar novamente quando algum arquivo é alterado)


sintaxe basica de uma rota da API:

app.post('/produto, (req, res) => {
    res.json({message: 'Criado com sucesso!'})
})

- método criar ou inserir: post
- rota ou endereco: /produto
- tipo de resposta: json
