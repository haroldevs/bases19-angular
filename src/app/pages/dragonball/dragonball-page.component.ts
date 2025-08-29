import { Component, computed, signal } from '@angular/core';

interface Character {
  id: number;
  name: string;
  power:number;
}

@Component({
  templateUrl: './dragonball-page.component.html',
})
export class DragonballPageComponent {


  name = signal('')
  power = signal(0);


  characters = signal<Character[]>([
    { id: 1, name: 'Goku', power: 9001 },
    // { id: 2, name: 'Vegeta', power: 8500 },
    // { id: 3, name: 'Piccolo', power: 8000 },
    // { id: 10, name: 'Yamcha', power: 500 },
  ]);

  powerClasses = computed(() => {
    return {
      'text-success': this.characters().every(c => c.power > 9000),
      'text-warning': this.characters().some(c => c.power > 8000 && c.power <= 9000),
      'text-danger': this.characters().some(c => c.power <= 8000),
    }
  })

  addCharacter() {
    if(!this.power() || !this.name() || this.power() <= 0 || this.name().trim() === '') {
      return;
    }

    const newCharacter: Character = {
      id: this.characters().length + 1,
      name: this.name(),
      power: this.power()
    }

    this.characters.update(chars => [...chars, newCharacter]);
    this.resetFields();
   
  }
   resetFields() {
      this.name.set('');
      this.power.set(0);
    }
}
