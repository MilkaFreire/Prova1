const form = document.getElementById("form");
const input = document.getElementById("input");
const lista = document.getElementById("lista");

const totalEl = document.getElementById("total");
const doneEl = document.getElementById("done");

let total = 0;
let done = 0;

// ADICIONAR TAREFA (SEM RECARREGAR)
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const texto = input.value.trim();
  if (texto === "") return;

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = texto;

  // MARCAR / DESMARCAR (CLIQUE NA LINHA)
  li.addEventListener("click", function () {
    const estaConcluida = li.classList.toggle("done");

    if (estaConcluida) {
      done++;
    } else {
      done--;
    }

    doneEl.textContent = done;
  });

  // EDITAR (SEM QUEBRAR ESTRUTURA)
  const btnEditar = document.createElement("button");
  btnEditar.textContent = "✏️";

  btnEditar.addEventListener("click", function (e) {
    e.stopPropagation(); // NÃO marcar tarefa

    const novoTexto = prompt("Editar tarefa:", span.textContent);

    if (novoTexto !== null && novoTexto.trim() !== "") {
      span.textContent = novoTexto; // NÃO recria elemento
    }
  });

  // EXCLUIR (ATUALIZA CONTADORES CORRETAMENTE)
  const btnExcluir = document.createElement("button");
  btnExcluir.textContent = "🗑️";

  btnExcluir.addEventListener("click", function (e) {
    e.stopPropagation(); // NÃO marcar tarefa

    // Se estava concluída, ajustar contador
    if (li.classList.contains("done")) {
      done--;
      doneEl.textContent = done;
    }

    li.remove();

    total--;
    totalEl.textContent = total;
  });

  li.appendChild(span);
  li.appendChild(btnEditar);
  li.appendChild(btnExcluir);

  lista.appendChild(li);

  total++;
  totalEl.textContent = total;

  input.value = "";
});