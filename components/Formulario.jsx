import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from "react-native-web";
import { globalStyles } from "../styles/globalStyles";

function validarCPF(cpf) {
  cpf = cpf.replace(/[^\d]+/g, "");
  if (cpf.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpf)) return false;

  let soma = 0;
  for (let i = 0; i < 9; i++) soma += parseInt(cpf.charAt(i)) * (10 - i);
  let resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.charAt(9))) return false;

  soma = 0;
  for (let i = 0; i < 10; i++) soma += parseInt(cpf.charAt(i)) * (11 - i);
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.charAt(10))) return false;

  return true;
}

export default function Formulario() {
  const [nome, setNome] = useState("");
  const [nomeError, setNomeError] = useState("");

  const [dataNascimento, setDataNascimento] = useState("");
  const [dataError, setDataError] = useState("");

  const [cpf, setCpf] = useState("");
  const [cpfError, setCpfError] = useState("");

  const [telefone, setTelefone] = useState("");
  const [telefoneError, setTelefoneError] = useState("");

  const [celular, setCelular] = useState("");
  const [celularError, setCelularError] = useState("");

  const [nomePai, setNomePai] = useState("");
  const [nomePaiError, setNomePaiError] = useState("");

  const [nomeMae, setNomeMae] = useState("");
  const [nomeMaeError, setNomeMaeError] = useState("");

  const [cep, setCep] = useState("");
  const [cepError, setCepError] = useState("");

  const [endereco, setEndereco] = useState("");
  const [enderecoError, setEnderecoError] = useState("");

  const [numero, setNumero] = useState("");
  const [numeroError, setNumeroError] = useState("");

  const [complemento, setComplemento] = useState("");

  const [cidade, setCidade] = useState("");
  const [cidadeError, setCidadeError] = useState("");

  const [estado, setEstado] = useState("");
  const [estadoError, setEstadoError] = useState("");


  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [senha, setSenha] = useState("");
  const [senhaError, setSenhaError] = useState("");

  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [confirmarSenhaError, setConfirmarSenhaError] = useState("");

  const calcularIdade = () => {
    if (!dataNascimento) return null;
    const partes = dataNascimento.split("/");
    if (partes.length !== 3) return null;
    const dia = parseInt(partes[0]);
    const mes = parseInt(partes[1]) - 1;
    const ano = parseInt(partes[2]);
    const nascimento = new Date(ano, mes, dia);
    if (isNaN(nascimento.getTime())) return null;

    const hoje = new Date();
    let idade = hoje.getFullYear() - ano;
    const m = hoje.getMonth() - mes;
    if (m < 0 || (m === 0 && hoje.getDate() < dia)) idade--;
    return idade;
  };


  const idade = calcularIdade();

  const validarNome = (text) => {
    setNome(text);
    if (!text.trim()) setNomeError("Nome é obrigatório");
    else if (text.trim().split(" ").length < 2) setNomeError("Digite nome e sobrenome");
    else setNomeError("");
  };

  const validarData = (text) => {
    setDataNascimento(text);
    const regex = /^\d{2}\/\d{2}\/\d{4}$/;
    if (!regex.test(text)) setDataError("Formato deve ser DD/MM/AAAA");
    else if (calcularIdade(text) === null) setDataError("Data inválida");
    else setDataError("");
  };

  function validarCPF(cpf) {
    cpf = cpf.replace(/[^\d]+/g, "");

    if (cpf.length !== 11) return false;

    if (/^(\d)\1{10}$/.test(cpf)) return false;

    let soma = 0;
    for (let i = 0; i < 9; i++) {
      soma += parseInt(cpf.charAt(i)) * (10 - i);
    }
    let resto = (soma * 10) % 11;
    if (resto === 10) resto = 0;
    if (resto !== parseInt(cpf.charAt(9))) return false;

    soma = 0;
    for (let i = 0; i < 10; i++) {
      soma += parseInt(cpf.charAt(i)) * (11 - i);
    }
    resto = (soma * 10) % 11;
    if (resto === 10) resto = 0;
    if (resto !== parseInt(cpf.charAt(10))) return false;

    return true;
  }

  const validarTelefone = (text) => {
    setTelefone(text);
    const regex = /^\(\d{2}\)\s\d{4}-\d{4}$/;
    if (!regex.test(text)) setTelefoneError("Formato: (11) 2345-6789");
    else setTelefoneError("");
  };

  const validarCelular = (text) => {
    setCelular(text);
    const regex = /^\(\d{2}\)\s9\d{4}-\d{4}$/;
    if (!regex.test(text)) setCelularError("Formato: (11) 91234-5678");
    else setCelularError("");
  };

  const validarCep = (text) => {
    setCep(text);
    const regex = /^\d{5}-\d{3}$/;
    if (!regex.test(text)) setCepError("Formato: 12345-678");
    else setCepError("");
  };

  const validarEndereco = (text) => {
    setEndereco(text);
    if (!text.trim()) setEnderecoError("Endereço é obrigatório");
    else setEnderecoError("");
  };

  const validarNumero = (text) => {
    setNumero(text);
    if (!text.trim()) setNumeroError("Número é obrigatório");
    else setNumeroError("");
  };

  const validarCidade = (text) => {
    setCidade(text);
    if (!text.trim()) setCidadeError("Cidade é obrigatória");
    else setCidadeError("");
  };

  const validarEstado = (text) => {
    setEstado(text);
    if (!text.trim()) setEstadoError("Estado é obrigatório");
    else setEstadoError("");
  };

  const validarEmail = (text) => {
    setEmail(text);
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(text)) setEmailError("Email inválido");
    else setEmailError("");
  };

  const validarSenha = (text) => {
    setSenha(text);
    if (text.length < 8) setSenhaError("Mínimo 8 caracteres");
    else if (!/[A-Z]/.test(text) || !/[a-z]/.test(text) || !/[0-9]/.test(text) || !/[^A-Za-z0-9]/.test(text)) {
      setSenhaError("Deve conter maiúscula, minúscula, número e símbolo");
    } else setSenhaError("");
  };

  const validarConfirmarSenha = (text) => {
    setConfirmarSenha(text);
    if (text !== senha) setConfirmarSenhaError("Senhas não coincidem");
    else setConfirmarSenhaError("");
  };

  const validarNomePai = (text) => {
    setNomePai(text);
    if (idade !== null && idade < 18 && !text.trim()) setNomePaiError("Nome do pai é obrigatório");
    else setNomePaiError("");
  };

  const validarNomeMae = (text) => {
    setNomeMae(text);
    if (idade !== null && idade < 18 && !text.trim()) setNomeMaeError("Nome da mãe é obrigatório");
    else setNomeMaeError("");
  };

  const handleSubmit = () => {
    validarNome(nome);
    validarData(dataNascimento);
    setCpf(cpf);
    if (!validarCPF(cpf)) setCpfError("CPF inválido");
    validarTelefone(telefone);
    validarCelular(celular);
    validarCep(cep);
    validarEmail(email);
    validarSenha(senha);
    validarConfirmarSenha(confirmarSenha);
    validarNomePai(nomePai);
    validarNomeMae(nomeMae);
    validarEndereco(endereco);
    validarNumero(numero);
    validarCidade(cidade);
    validarEstado(estado);

    if (
      nomeError || dataError || cpfError || telefoneError || celularError ||
      cepError || emailError || senhaError || confirmarSenhaError ||
      nomePaiError || nomeMaeError || enderecoError || numeroError || cidadeError || estadoError
    ) {
      Alert.alert("Erro", "Verifique os campos inválidos!");
      return;
    }

    Alert.alert("Sucesso", "Formulário enviado com sucesso!");
    console.log("Dados enviados:", {
      nome, dataNascimento, cpf, telefone, celular,
      nomePai, nomeMae, cep, endereco, numero, complemento,
      cidade, estado, email
    });

    setNome("");
    setDataNascimento("");
    setCpf("");
    setTelefone("");
    setCelular("");
    setNomePai("");
    setNomeMae("");
    setCep("");
    setEndereco("");
    setNumero("");
    setComplemento("");
    setCidade("");
    setEstado("");
    setEmail("");
    setSenha("");
    setConfirmarSenha("");

    setNomeError("");
    setDataError("");
    setCpfError("");
    setTelefoneError("");
    setCelularError("");
    setNomePaiError("");
    setNomeMaeError("");
    setCepError("");
    setEnderecoError("");
    setNumeroError("");
    setCidadeError("");
    setEstadoError("");
    setEmailError("");
    setSenhaError("");
    setConfirmarSenhaError("");
  };

  return (
    <ScrollView style={globalStyles.container}>
      <View style={globalStyles.scrollContent}>
        <Text style={globalStyles.title}>Formulário</Text>

        <Text style={globalStyles.sectionTitle}>Informações Pessoais</Text>
        <TextInput
          style={[globalStyles.input, nomeError && globalStyles.inputError]}
          placeholder="Nome Completo"
          value={nome}
          onChangeText={validarNome}
        />
        {nomeError ? <Text style={globalStyles.errorText}>{nomeError}</Text> : null}

        <TextInput
          style={[globalStyles.input, dataError && globalStyles.inputError]}
          placeholder="Data de Nascimento (DD/MM/AAAA)"
          value={dataNascimento}
          onChangeText={validarData}
        />
        {dataError ? <Text style={globalStyles.errorText}>{dataError}</Text> : null}

        <TextInput
          style={[globalStyles.input, cpfError && globalStyles.inputError]}
          placeholder="CPF"
          value={cpf}
          onChangeText={(text) => {
            setCpf(text);
            if (!validarCPF(text)) setCpfError("CPF inválido");
            else setCpfError("");
          }}
        />
        {cpfError ? <Text style={globalStyles.errorText}>{cpfError}</Text> : null}

        <TextInput
          style={[globalStyles.input, telefoneError && globalStyles.inputError]}
          placeholder="Telefone Fixo (com DDD)"
          value={telefone}
          onChangeText={validarTelefone}
        />
        {telefoneError ? <Text style={globalStyles.errorText}>{telefoneError}</Text> : null}

        <TextInput
          style={[globalStyles.input, celularError && globalStyles.inputError]}
          placeholder="Celular (com DDD)"
          value={celular}
          onChangeText={validarCelular}
        />
        {celularError ? <Text style={globalStyles.errorText}>{celularError}</Text> : null}

        {idade !== null && idade < 18 && (
          <>
            <Text style={globalStyles.sectionTitle}>Informações Complementares</Text>

            <TextInput
              style={[globalStyles.input, nomePaiError && globalStyles.inputError]}
              placeholder="Nome do Pai"
              value={nomePai}
              onChangeText={validarNomePai}
            />
            {nomePaiError ? <Text style={globalStyles.errorText}>{nomePaiError}</Text> : null}

            <TextInput
              style={[globalStyles.input, nomeMaeError && globalStyles.inputError]}
              placeholder="Nome da Mãe"
              value={nomeMae}
              onChangeText={validarNomeMae}
            />
            {nomeMaeError ? <Text style={globalStyles.errorText}>{nomeMaeError}</Text> : null}
          </>
        )}

        <Text style={globalStyles.sectionTitle}>Endereço</Text>
        <TextInput
          style={[globalStyles.input, cepError && globalStyles.inputError]}
          placeholder="CEP"
          value={cep}
          onChangeText={validarCep}
        />
        {cepError ? <Text style={globalStyles.errorText}>{cepError}</Text> : null}

        <TextInput
          style={[globalStyles.input, enderecoError && globalStyles.inputError]}
          placeholder="Endereço"
          value={endereco}
          onChangeText={validarEndereco}
        />
        {enderecoError ? <Text style={globalStyles.errorText}>{enderecoError}</Text> : null}

        <TextInput
          style={[globalStyles.input, numeroError && globalStyles.inputError]}
          placeholder="Número"
          value={numero}
          onChangeText={validarNumero}
        />
        {numeroError ? <Text style={globalStyles.errorText}>{numeroError}</Text> : null}

        <TextInput
          style={[globalStyles.input, cidadeError && globalStyles.inputError]}
          placeholder="Cidade"
          value={cidade}
          onChangeText={validarCidade}
        />
        {cidadeError ? <Text style={globalStyles.errorText}>{cidadeError}</Text> : null}

        <TextInput
          style={[globalStyles.input, estadoError && globalStyles.inputError]}
          placeholder="Estado"
          value={estado}
          onChangeText={validarEstado}
        />
        {estadoError ? <Text style={globalStyles.errorText}>{estadoError}</Text> : null}

        <Text style={globalStyles.sectionTitle}>Informações da Conta</Text>
        <TextInput
          style={[globalStyles.input, emailError && globalStyles.inputError]}
          placeholder="Email"
          value={email}
          onChangeText={validarEmail}
        />
        {emailError ? <Text style={globalStyles.errorText}>{emailError}</Text> : null}

        <TextInput
          style={[globalStyles.input, senhaError && globalStyles.inputError]}
          placeholder="Senha"
          secureTextEntry
          value={senha}
          onChangeText={validarSenha}
        />
        {senhaError ? <Text style={globalStyles.errorText}>{senhaError}</Text> : null}

        <TextInput
          style={[globalStyles.input, confirmarSenhaError && globalStyles.inputError]}
          placeholder="Confirmar Senha"
          secureTextEntry
          value={confirmarSenha}
          onChangeText={validarConfirmarSenha}
        />
        {confirmarSenhaError ? <Text style={globalStyles.errorText}>{confirmarSenhaError}</Text> : null}

        <TouchableOpacity style={globalStyles.button} onPress={handleSubmit}>
          <Text style={globalStyles.buttonText}>Enviar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
