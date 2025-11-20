import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HeaderComponent } from '../../components/header/header';
import { TarefaService } from '../../services/tarefa';
import { ITarefa } from '../../models/tarefa';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HeaderComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {

  tarefas: ITarefa[] = [];
  hoje = new Date();

  constructor(
    private service: TarefaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.carregarTarefas();
  }

  carregarTarefas(): void {
    this.tarefas = this.service.listar();
  }

  nova(): void {
    this.router.navigate(['/tarefa-nova']);
  }

  editar(id: string): void {
    this.router.navigate(['/tarefa-atualiza', id]);
  }

  deletar(id: string): void {
    if (confirm('Deseja excluir esta tarefa?')) {
      this.service.deletar(id);
      this.carregarTarefas();
    }
  }
}
