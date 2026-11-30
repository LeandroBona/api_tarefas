// ENDEREÇO DA API 
const api = "https://jsonplaceholder.typicode.com/todos"

// LISTA DE TAREFAS
let tarefas = []

// INDENTIFICAR AS PRÓXIMAS TAREFAS
let proximoId = 201

/// GET - PEGAR AS TAREFAS JÁ CADASTRADAS

async function listarTarefas(){
    try{
        // esperando a resposta da api
        let resposta = await fetch(api + "?_limit=3")

        // verificar se teve resposta
        if(!resposta.ok){
            alert("Erro ao buscar tarefas")
        }

        // caso nao tenha erro
        let dados = await resposta.json()

        // guardar as tarefas recebidas
        tarefas = dados.map(function(tarefa){
            return{
                id: tarefa.id,
                apiId: tarefa.id,
                title: tarefa.title,
                completed: tarefa.completed
            }
        })

        mostrarTarefas()
    }catch (erro){
        document.getElementById("mensagem").innerText=
            "Não foi possível carregar as tarefas"

        console.log(erro)
    }
}

// MOSTRAR AS TERFAS NO HTML

function mostrarTarefas(){
    let lista = document.getElementById("listaTarefas")

    lista.innerHTML = ""

    tarefas.forEach(function(tarefa){
        //criar o item da lista
        let item = document.createElement("li")

        //mostrar o nome da tarefa
        let nome = document.createElement("span")

        nome.innerText = tarefa.title

        // verificar se a tarefa já foi concluida
        if(tarefa.completed == true){
            nome.classList.add("concluida")
        }

        console.log(nome.value)

        // botao de concluir tarefa
        let botaoConcluir = document.createElement("button")

        botaoConcluir.innerText = 
            tarefa.completed ? "Reabrir" : "Concluir"

       botaoConcluir.onclick = function(){
        concluirTarefa(tarefa.id)
       }

       // BOTAO DE EDITAR
       let botaoEditar = document.createElement("button")

       botaoEditar.innerText = "Editar"
       botaoEditar.classList.add("editar")

       botaoEditar.onclick = function(){
        editarTarefa(tarefa.id)
       }

       // BOTAO DE EXCLUIR
       let botaoExcluir = document.createElement("button")

       botaoExcluir.innerText = "Excluir"
       botaoExcluir.classList.add("excluir")

       botaoExcluir.onclick = function(){
        excluirTarefa(tarefa.id)
       }

       // ADICIONANDO OS ELEMENTOS NA TELA
       item.appendChild(nome)
       item.appendChild(botaoConcluir)
       item.appendChild(botaoEditar)
       item.appendChild(botaoExcluir)

       // ADICIONAR O ITEM À LISTA
       lista.appendChild(item)
    })
}

// POST - POSTAR/PUBLICAR/CRIAR/CADASTRAR

async function adicionarTarefa(evento) {
    evento.preventDefault()

    let campo = document.getElementById("novaTarefa")

    let titulo = campo.value.trim()

    if(titulo === ""){
        alert("Digite uma tarefa!")
        return
    }

    let novaTarefa = {
        title: titulo,
        completed: false,
        userId: 1
    }

    try{

        let resposta = await fetch(api,{
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(novaTarefa)
        })

        if(!resposta.ok){
            alert("Erro ao cadastrar a tarefa")
        }

        let dados = await resposta.json()

        console.log("Resposta do post", dados)

        // ADICIONAR A TAREFA NA LISTA DE TAREFAS DA PAGINA
        tarefas.push({
            id: proximoId++,
            apiId: null,
            title: titulo,
            completed: false
        })

        mostrarTarefas()

        campo.value = ""
    }catch (erro){
        alert("Erro ao adicionar tarefa")
        console.log(erro)
    }

}

// PATCH/PUT = ATUALIZAR AS  INFORMAÇÕES. 
// CONCLUIR A TAREFA OU REABRIR

async function concluirTarefa(id){
    let tarefa = tarefas.find(function(item){
        return item.id == id
    })

    if(!tarefa) return

    let novoStatus = !tarefa.completed

    try{

        // UTILIZAR O METODO PATCH apenas para as tarefas
        // originais da API.

        if(tarefa.apiID != null){

            let respota = await fetch(
                api + "/" + tarefa.apiId,
                {
                    method: "PATCH",

                    headers:{
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        completed: novoStatus
                    })
                }
            )
            if(!resposta.ok){
                alert("Erro ao atualizar")
            }
        }
        tarefa.completed = novoStatus
        mostrarTarefas()
    }catch (erro){
       alert("Erro ao atualizar tarefa")
       console.log(erro) 
    }
}

// INICIANDO A APLICAÇÃO

document.getElementById("formTarefa").addEventListener("submit", adicionarTarefa)

listarTarefas()
