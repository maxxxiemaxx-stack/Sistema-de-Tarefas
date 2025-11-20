import { Injectable } from '@angular/core';
import { ITarefa } from '../models/tarefa';

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private key = 'lista_tarefas';
  private tarefas: ITarefa[] = [];

  constructor() {
    this.load();
  }

  private save() {
    localStorage.setItem(this.key, JSON.stringify(this.tarefas));
  }

  private load() {
    const raw = localStorage.getItem(this.key);
    this.tarefas = raw ? JSON.parse(raw) : [];
  }

  listar(): ITarefa[] {
    return [...this.tarefas];
  }

  buscarPorId(id: string): ITarefa | undefined {
    return this.tarefas.find(t => t.id === id);
  }

  cadastrar(tarefa: ITarefa) {
    tarefa.id = Date.now().toString();
    this.tarefas.push(tarefa);
    this.save();
  }

  atualizar(tarefa: ITarefa) {
    const index = this.tarefas.findIndex(t => t.id === tarefa.id);
    if (index !== -1) {
      this.tarefas[index] = tarefa;
      this.save();
    }
  }

  deletar(id: string) {
    this.tarefas = this.tarefas.filter(t => t.id !== id);
    this.save();
  }
}
