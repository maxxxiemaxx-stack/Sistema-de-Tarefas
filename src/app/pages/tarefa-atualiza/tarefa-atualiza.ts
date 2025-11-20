import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HeaderComponent } from '../../components/header/header';
import { TarefaService } from '../../services/tarefa';
import { ITarefa } from '../../models/tarefa';

@Component({
  selector: 'app-tarefa-atualiza',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent],
  templateUrl: './tarefa-atualiza.html',
  styleUrls: ['./tarefa-atualiza.css']
})
export class TarefaAtualizaComponent implements OnInit {

  tarefa!: ITarefa;
  categorias: string[] = ['domestico', 'pessoal', 'trabalho'];

  constructor(
    private route: ActivatedRoute,
    private service: TarefaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      alert('ID inválido!');
      this.router.navigate(['/']);
      return;
    }

    const tarefaEncontrada = this.service.buscarPorId(id);

    if (!tarefaEncontrada) {
      alert('Tarefa não encontrada!');
      this.router.navigate(['/']);
      return;
    }

    this.tarefa = { ...tarefaEncontrada };
  }

  setCategoria(categoria: string): void {
    this.tarefa.categoria = categoria;
  }

  atualizar(): void {
    const camposPreenchidos =
      this.tarefa.nome &&
      this.tarefa.data &&
      this.tarefa.prioridade &&
      this.tarefa.categoria;

    if (!camposPreenchidos) {
      alert('Preencha todos os campos!');
      return;
    }

    this.service.atualizar(this.tarefa);
    this.router.navigate(['/']);
  }
}
