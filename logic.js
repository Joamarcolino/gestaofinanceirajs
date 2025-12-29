const lancamentos = [
  ,
]
function adicionar(){
  const valor = +document.querySelector(".valor").value
  const descricao = document.querySelector(".descricao").value
  let lancamento = {valor, descricao}
  lancamentos.push(lancamento)
  mostranatela()
  console.log(lancamento)
}
function deleteitem(index){
  lancamentos.filter((_,i) => i !== index)
}
function mostranatela(){
  const tbody = document.querySelector("tbody")
  tbody.innerText = ""

  let saldo = 1000

  lancamentos.map((l, i) => {
    const tr = document.createElement("tr")

    const td1 = document.createElement("td")
    td1.innerText = l.descricao
    const td2 = document.createElement("td")
    td2.innerText = l.descricao
    const th = document.createElement("th")
    saldo += l.valor
    th.innerText = saldo
    const deletebutton = document.createElement("button")
    deletebutton.innerText = "Delete"


    tr.appendChild(td1)
    tr.appendChild(td2)
    tr.appendChild(th)
    tr.appendChild(deletebutton)
    
    tbody.appendChild(tr)
  })
}