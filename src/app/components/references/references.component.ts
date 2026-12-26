import { Component, inject, signal, WritableSignal, computed, Signal, DestroyRef } from '@angular/core';
import { ReferencesService } from '../../services/references.service';
import { References } from '../../interfaces/references';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-references',
  imports: [],
  templateUrl: './references.component.html',
  styleUrl: './references.component.scss'
})

export class ReferencesComponent {
  ls = inject(LanguageService);
  ref = inject(ReferencesService);

  targetIndex: WritableSignal<number> = signal(0);
  currentRefIndex: WritableSignal<number> = signal(0);
  animate: WritableSignal<boolean> = signal(false);
  animateLeft: WritableSignal<boolean> = signal(false);
  animateClick: WritableSignal<boolean> = signal(false);
  animateRight: WritableSignal<boolean> = signal(false);
  paused = signal(matchMedia('(prefers-reduced-motion: reduce)').matches);
  timeOut: any;

  nextRef: WritableSignal<References> = signal({
    name: {},
    ref: {},
    img: ''
  });

  currentRef: Signal<References> = computed(() => this.ref.references[this.currentRefIndex()]);
  prevIndex: Signal<number> = computed(() => this.currentRefIndex() === 0 ? this.ref.references.length - 1 : this.currentRefIndex() - 1);
  nextIndex: Signal<number> = computed(() => this.currentRefIndex() === this.ref.references.length - 1 ? 0 : this.currentRefIndex() + 1);

  constructor() {
    this.getReferences(this.currentRefIndex());
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timeOut));
  }


  getReferences(index: number) {
    this.currentRefIndex.set(index);
    this.resetBoolean();
    this.startTimer();
  }


  next(index: number) {
    if (this.animate()) return;
    this.prepareChange(index);
    this.animateRight.set(true);
    setTimeout(() => this.getReferences(index), 1450);
  }


  previous(index: number) {
    if (this.animate()) return;
    this.prepareChange(index);
    this.animateLeft.set(true);
    setTimeout(() => this.getReferences(index), 1450);
  }


  click(index: number) {
    if (this.animate()) return;
    this.prepareChange(index);
    this.nextRef.set(this.ref.references[index]);
    this.animateClick.set(true);
    setTimeout(() => this.getReferences(index), 1450);
  }


  prepareChange(index: number) {
    this.timeOut ? clearTimeout(this.timeOut) : '';
    this.targetIndex.set(index);
    this.animate.set(true);
  }


  resetBoolean() {
    this.animateClick.set(false);
    this.animateLeft.set(false);
    this.animateRight.set(false);
    this.animate.set(false);
  }


  startTimer() {
    clearTimeout(this.timeOut);
    if (this.paused()) return;
    this.timeOut = setTimeout(() => {
      this.previous(this.nextIndex());
    }, 15000);
  }

  togglePaused() {
    this.paused.set(!this.paused());
    this.startTimer();
  }

}

