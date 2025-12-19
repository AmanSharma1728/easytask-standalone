import {
  Component,
  signal,
  computed,
  Input,
  input,
  Output,
  EventEmitter,
  output,
} from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';

import { User } from './user.model';
import { CardComponent } from '../shared/card/card.component';

const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  // selectedUser = signal(DUMMY_USERS[randomIndex]);
  //using signals for computed values is done through the 'computed' function which itself returns another signal and the callback passed to it gets executed only when the signal used inside the callback changes
  // imagePath = computed(() => 'assets/users/' + this.selectedUser().avatar);
  // userName = computed(() => this.selectedUser().name);
  //using getters is the old approach
  // get imagePath() {
  //   return 'assets/users/' + this.selectedUser().avatar;
  // }
  // get userName() {
  //   return this.selectedUser.name;
  // }
  // onSelectUser() {
  //   const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
  //   this.selectedUser.set(DUMMY_USERS[randomIndex]);
  // }
  //taking inputs is the new norm
  // @Input({ required: true }) avatar!: string;
  // @Input({ required: true }) name!: string;
  // get imagePath() {
  //   return 'assets/users/' + this.avatar;
  // }
  // onSelectUser() {}
  //taking inputs the signal way
  //here we use the 'input' function which exposes the input-value as a signal but these InputSignals are read-only so they cannot be changed from within the UserComponent but can be changed(or set) when the AppComponent passes a value
  // avatar = input.required<string>();
  // name = input.required<string>();
  // imagePath = computed(() => 'assets/users/' + this.avatar());
  // onSelectUser() {}

  //for older projects Input Decorator are preffered way so lets just stick to that
  // @Input({ required: true }) id!: string;
  // @Input({ required: true }) avatar!: string;
  // @Input({ required: true }) name!: string;

  //instead of these 3 inputs we can simply have 1 single input i.e a user object
  @Input({ required: true }) user!: User;

  //creating a custom Output event
  //'select' is an event which can now be handled on the parent component i.e AppComponent
  @Output() select = new EventEmitter<string>();

  //under the hood using 'output' is same as the @Output and new EventEmitter() approach
  // select = output<string>();

  //checking whether a user is selected or not
  @Input({ required: true }) selected!: boolean;

  get imagePath() {
    return 'assets/users/' + this.user.avatar;
  }

  onSelectUser() {
    this.select.emit(this.user.id);
  }
}
