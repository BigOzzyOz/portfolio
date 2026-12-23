import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})

export class ScrollService {

    scrollTo(anchor: string, offset: number = 0) {
        const currentPath = window.location.pathname;
        if (currentPath === '/' || anchor === 'home') this.scrollOnPage(anchor, offset);
        else window.location.href = '/?scrollTo=' + anchor;
    }


    scrollOnPage(anchor: string, offset: number = 0) {
        const element = document.getElementById(anchor);
        if (!element) return;
        const offsetPosition = element.getBoundingClientRect().top + window.scrollY - offset;
        this.setNewURL();
        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }


    setNewURL() {
        const url = new URL(window.location.href);
        url.searchParams.delete('scrollTo');
        window.history.replaceState({}, '', url.toString());
    }
}