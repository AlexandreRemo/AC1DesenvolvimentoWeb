import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

class Post{
  id!: number;
  titulo!: string;
  autor!: string;
  dataPublicacao!: string;
  conteudo!: string;
  numCurtidas!: number;
  listaComentarios!: string[]
}

@Component({
  selector: 'app-blog-component',
  imports: [FormsModule],
  templateUrl: './blog-component.html',
  styleUrl: './blog-component.css'
})
export class BlogComponent {
  comentTexto: string = ""

curtir(id: number){
  const post = this.posts.filter((p) => p.id == id)[0]
  post.numCurtidas++
}
comentar(id: number){
  const post = this.posts.filter((p) => p.id == id)[0]
  post.listaComentarios.push(this.comentTexto)
  this.comentTexto = '';
}


  posts: Post[] = [
  {id: 1,titulo: 'Resenha de Livro', autor: 'Jhonattan Michael', dataPublicacao: '09/08/2008', conteudo: 'Resenha de livro bem ilucitado pelo autor.', numCurtidas: 0, listaComentarios : ['Muito boa a resenha']}  ,
  {id: 2,titulo: 'Receita de Bolo', autor: 'Pedro Savioli', dataPublicacao: '01/10/2010', conteudo: 'Bolo de chocalate com chantily.', numCurtidas: 0, listaComentarios : ['1 Xícara de farinha de trigo']}  ,
  {id: 3,titulo: 'Lista de Treino', autor: 'Christian Bale', dataPublicacao: '10/02/2009', conteudo: 'Exercícios para ganhar massa muscular', numCurtidas: 0, listaComentarios : ['Muito boa a lista, ganhei 3 kg em um mês']}];
}
