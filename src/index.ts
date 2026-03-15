import { Especialidade } from "./types/especialidade";
import { Paciente } from "./types/paciente";
import { StatusConsulta } from "./types/statusConsulta";
import { Medico } from "./interfaces/medico";
import { Consulta } from "./interfaces/consulta";

// === DADOS BASE ===
const cardiologia: Especialidade = { id: 1, nome: "Cardiologia" };
const ortopedia: Especialidade = { id: 2, nome: "Ortopedia", descricao: "Tratamento de ossos e articulações" };
const pediatria: Especialidade = { id: 3, nome: "Pediatria" };

const medico1: Medico = { id: 1, nome: "Dr. Roberto Silva", crm: "CRM12345", especialidade: cardiologia, ativo: true };
const medico2: Medico = { id: 2, nome: "Dra. Ana Paula Costa", crm: "CRM54321", especialidade: ortopedia, ativo: true };
const medico3: Medico = { id: 3, nome: "Dr. João Mendes", crm: "CRM98765", especialidade: pediatria, ativo: true };

const paciente1: Paciente = { id: 1, nome: "Carlos Andrade", cpf: "123.456.789-00", email: "carlos@email.com" };
const paciente2: Paciente = { id: 2, nome: "Maria Silva", cpf: "987.654.321-00", email: "maria@email.com", telefone: "(11) 98765-4321" };
const paciente3: Paciente = { id: 3, nome: "Pedro Santos", cpf: "456.789.123-00", email: "pedro@email.com" };

// === FUNÇÕES DO SISTEMA ===
function criarConsulta(id: number, medico: Medico, paciente: Paciente, data: Date, valor: number): Consulta {
  return { id, medico, paciente, data, valor, status: "agendada" };
}

function confirmarConsulta(consulta: Consulta): Consulta {
  return { ...consulta, status: "confirmada" };
}

function cancelarConsulta(consulta: Consulta): Consulta | null {
  if (consulta.status === "realizada") return null;
  return { ...consulta, status: "cancelada" };
}

function realizarConsulta(consulta: Consulta): Consulta {
  return { ...consulta, status: "realizada" };
}

function exibirConsulta(consulta: Consulta): string {
  const valorFormatado = consulta.valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  return `Consulta #${consulta.id} | Med: ${consulta.medico.nome} | Paciente: ${consulta.paciente.nome} | Data: ${consulta.data.toLocaleDateString("pt-BR")} | Valor: ${valorFormatado} | Status: ${consulta.status.toUpperCase()}`;
}

// === RESOLUÇÃO DAS ATIVIDADES (1 A 4) ===

function listarConsultasPorStatus(consultas: Consulta[], status: StatusConsulta): Consulta[] {
  return consultas.filter((consulta) => consulta.status === status);
}

function listarConsultasFuturas(consultas: Consulta[]): Consulta[] {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0); 
  return consultas.filter((consulta) => consulta.data >= hoje);
}

function calcularFaturamento(consultas: Consulta[]): number {
  return consultas
    .filter((consulta) => consulta.status === "realizada")
    .reduce((total, consulta) => total + consulta.valor, 0);
}

// Criando o Array e as 5 consultas variadas
const consultas: Consulta[] = [];

// 1. Agendada (Futuro) - Lembrete: Mês 5 = Junho
const c1 = criarConsulta(1, medico1, paciente1, new Date(2026, 5, 10), 350);
consultas.push(c1);

// 2. Confirmada (Futuro)
let c2 = criarConsulta(2, medico2, paciente2, new Date(2026, 6, 15), 450);
c2 = confirmarConsulta(c2);
consultas.push(c2);

// 3. Realizada (Passado)
let c3 = criarConsulta(3, medico3, paciente3, new Date(2025, 10, 5), 300);
c3 = realizarConsulta(c3);
consultas.push(c3);

// 4. Cancelada
let c4 = criarConsulta(4, medico1, paciente3, new Date(2026, 1, 20), 350);
const c4Cancelada = cancelarConsulta(c4);
if (c4Cancelada) consultas.push(c4Cancelada);

// 5. Realizada (Passado)
let c5 = criarConsulta(5, medico2, paciente1, new Date(2025, 11, 20), 450);
c5 = realizarConsulta(c5);
consultas.push(c5);

// === EXIBIÇÃO NO TERMINAL ===
console.log("=== TODAS AS CONSULTAS ===");
consultas.forEach(c => console.log(exibirConsulta(c)));

console.log("\n=== CONSULTAS FUTURAS ===");
listarConsultasFuturas(consultas).forEach(c => console.log(exibirConsulta(c)));

console.log("\n=== FATURAMENTO TOTAL (Apenas Realizadas) ===");
const faturamento = calcularFaturamento(consultas);
console.log(faturamento.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }));