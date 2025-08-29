import { UpperCasePipe } from "@angular/common";
import { Component, computed, signal } from "@angular/core";

@Component({
    templateUrl: './hero-page.component.html',
    imports: [UpperCasePipe],
})
export class HeroPageComponent {
name= signal('Ironman');
age = signal(35);

heroDescription = computed(() => {
    const description = `${this.name()} is ${this.age()} years old.`;
    return description;
});

capitalizedName = computed(() => {
    return this.name().toUpperCase();
});

changeHero() {
    this.name.set('Spiderman');
    this.age.set(28);
}
resetForm() {
    this.name.set('Ironman');
    this.age.set(35);
}

changeAge() {
    this.age.set(54);
}
    
}