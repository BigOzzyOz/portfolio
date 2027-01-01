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
            this.createOrUpdateCanonicalLinkTag();
        });

    }


    override updateTitle(snapshot: RouterStateSnapshot) {
        this.page.set(this.buildTitle(snapshot) ?? 'home');
    }

    private getCanonicalUrl(): string {
        const address = 'https://jan-holtschke.de/'
        if (this.page() === 'home') return address;
        else return address + this.page();
    }

    private getCanonicalLinkTag(): HTMLLinkElement {
        const link = this.document.createElement('link');
        link.setAttribute('rel', 'canonical');
        return link;
    }

    private createOrUpdateCanonicalLinkTag() {
        let link = this.document.head.querySelector(`link[rel="canonical"]`) as HTMLLinkElement;
        if (!link) {
            link = this.getCanonicalLinkTag();
            this.document.head.appendChild(link);
        }
        link.setAttribute('href', this.getCanonicalUrl());
    }
}