import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})

export class ScrollService {

    scrollTo(anchor: string, offset: number = 0) {
        const element = document.getElementById(anchor);
        if (!element) return;
        const offsetPosition = element.getBoundingClientRect().top + window.scrollY - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }
}