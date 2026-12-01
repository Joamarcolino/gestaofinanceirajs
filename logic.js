LANCAMENTOS = []
const descricaoInput = document.querySelector(".descricao")

function adicionar(event){
  event.preventDefault()
  const valor = +document.querySelector(".valor").value
  const descricao = descricaoInput.value
  const lancamento = {valor, descricao}
  if (!valor) return alert("Não deixe o valor sem nada.");
  if(!descricao) return alert("Não deixe sem nenhuma razão.");
  LANCAMENTOS.push(lancamento)
  render()
  valor = 0
  descricao.innerText = ""
  console.log(valor)
}
function deleteLancamento(index){
  LANCAMENTOS.splice(index, 1)
  render()
}
function render(){
  const tbody = document.querySelector("tbody")
  tbody.innerHTML = null
let saldo = 0
  LANCAMENTOS.map((lancamento, index) => {
    const tr = document.createElement("tr")
    const td1 = document.createElement("td")
    td1.innerText = lancamento.descricao
    const td2 = document.createElement("td")
    td2.innerText = lancamento.valor
    saldo = lancamento.valor + saldo
    const th = document.createElement("th")
    const deletebutton = document.createElement("button")
    deletebutton.innerText = "delete"
    deletebutton.onclick = () => deleteLancamento(index)
    th.innerText = saldo
    tr.appendChild(td1)
    tr.appendChild(td2)
    tr.appendChild(th)
    tr.appendChild(deletebutton)
    tbody.appendChild(tr)
  })
  if (lancamento.valor >= 1) return lancamento.valor.style.color = "lime"
}

render()