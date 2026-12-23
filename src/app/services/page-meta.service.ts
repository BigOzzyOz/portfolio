import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { LanguageService } from './language.service';

@Injectable({
    providedIn: 'root'
})

export class PageMetaService extends TitleStrategy {
    private ls = inject(LanguageService);
    private title = inject(Title);
    private meta = inject(Meta);
    private document = inject(DOCUMENT);
    private page = signal('home');

    constructor() {
        super();
        effect(() => {
            const language = this.ls.current();
            const texts = this.ls.meta[language];
            this.document.documentElement.lang = language;
            this.title.setTitle(texts[this.page() + 'Title']);
            this.meta.updateTag({ name: 'description', content: texts[this.page() + 'Description'] });
        });
    }


    override updateTitle(snapshot: RouterStateSnapshot) {
        this.page.set(this.buildTitle(snapshot) ?? 'home');
    }
}