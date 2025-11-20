import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HeaderComponent } from '../../components/header/header';
import { TarefaService } from '../../services/tarefa';
import { createITarefa, ITarefa } from '../../models/tarefa';

@Component({
  selector: 'app-tarefa-nova',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent],
  templateUrl: './tarefa-nova.html',
  styleUrls: ['./tarefa-nova.css']
})
export class TarefaNovaComponent {

  tarefa: ITarefa = createITarefa();
  categorias: string[] = ['domestico', 'pessoal', 'trabalho'];

  constructor(
    private service: TarefaService,
    private router: Router
  ) {}

  setCategoria(categoria: string): void {
    this.tarefa.categoria = categoria;
  }

  salvar(): void {
    const camposPreenchidos =
      this.tarefa.nome &&
      this.tarefa.data &&
      this.tarefa.prioridade &&
      this.tarefa.categoria;

    if (!camposPreenchidos) {
      alert('Preencha todos os campos!');
      return;
    }

    this.service.cadastrar(this.tarefa);
    this.router.navigate(['/']);
  }
}
