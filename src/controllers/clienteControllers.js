const clienteModel = require("../models/clienteModels");

async function listarTodos(req, res) {
  try {
    const clientes = await clienteModel.listarTodos();
    res.status(200).json(clientes);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao listar clientes",
      erro: erro.message,
    });
  }
}

async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    const cliente = await clienteModel.buscarPorId(id);

    if (cliente) {
      res.status(200).json(cliente);
    } else {
      res.status(404).json({
        mensagem: `cliente ${id} não encontrado`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar cliente",
      erro: erro.message,
    });
  }
}

async function criar(req, res) {
  try {
    const { nome, cpf, telefone, email } =
      req.body;

    if (
      !nome ||
      !cpf ||
      !telefone ||
      !email
    ) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios",
      });
    }

    const novocliente = await clienteModel.criar({
      nome,
      cpf,
      telefone,
      email
    });

    res.status(201).json(novocliente);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao criar cliente",
      erro: erro.message,
    });
  }
}

async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nome, cpf, telefone, email } =
      req.body;

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    if (
      !nome ||
      !cpf ||
      !telefone ||
      !email
    ) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios",
      });
    }

    const clienteAtualizado = await clienteModel.atualizar(id, {
      nome,
      cpf,
      telefone,
      email,
    });

    if (clienteAtualizado) {
      res.status(200).json(clienteAtualizado);
    } else {
      res.status(404).json({
        mensagem: `cliente ${id} não encontrado`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao atualizar cliente",
      erro: erro.message,
    });
  }
}

async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    const deletado = await clienteModel.deletar(id);

    if (deletado) {
      res.status(200).json({
        mensagem: `cliente ${id} removido com sucesso`,
      });
    } else {
      res.status(404).json({
        mensagem: `cliente ${id} não encontrado`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao deletar cliente",
      erro: erro.message,
    });
  }
}

async function buscarPorNome(req, res) {
  try {
    const { nome } = req.params;
    const clientes = await clienteModel.buscarPorNome(nome);
    res.status(200).json(clientes);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar clientes por nome",
      erro: erro.message,
    });
  }
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPorNome,
};
