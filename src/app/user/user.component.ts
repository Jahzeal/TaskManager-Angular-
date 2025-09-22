import { Component, computed, signal, Input, Output, EventEmitter, input, output } from '@angular/core';
// type User = {
//   id: string,
//     name: string,
//     avatar: string
// } using type method
import { User } from './user.model';// using interface method
// import { CardComponent } from '../shared/card/card.component';



@Component({
  selector: 'app-user',
  // standalone: true, using modules 
  templateUrl: './user.component.html',
  // imports: [CardComponent], no longer needed since we are using modules
  styleUrl: './user.component.css'
})
export class UserComponent {
  // @Input({ required: true }) id!: string;
  // @Input({required:true}) avatar!: string;
  // @Input({ required: true }) name!: string;  replacing this with a single input 
  @Input({required: true}) selected!: boolean;
  @Input({ required: true }) user!: User;
  @Output() select = new EventEmitter(); // so this evebtemiiter is tied to the select
  // avatar = input.required<string>();
  // name = input.required<string>(); //input property for user name
  // computed property for image path

  // select = output<string>(); output function to emit 


  // imagePath = computed(() => {
  //   return 'assets/users/' + this.avatar();
  // })
  get imagePath() {
    return `assets/users/` + this.user.avatar;
  }
  onSelectUser() {
    this.select.emit(this.user.id);
  };
}
