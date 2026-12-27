import { TestBed } from '@angular/core/testing';

import { ScrollService } from './scroll.service';

describe('ScrollService', () => {
    let service: ScrollService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(ScrollService);
    });

    it('should scroll to an existing element', () => {
        const element = document.createElement('div');
        element.id = 'scrollTest';
        document.body.appendChild(element);
        const scrollSpy = vi.spyOn(window, 'scrollTo').mockReturnValue(undefined);
        service.scrollOnPage('scrollTest');
        expect(scrollSpy).toHaveBeenCalled();
        element.remove();
    });

    it('should ignore an unknown element', () => {
        const scrollSpy = vi.spyOn(window, 'scrollTo').mockReturnValue(undefined);
        service.scrollOnPage('doesNotExist');
        expect(scrollSpy).not.toHaveBeenCalled();
    });
});
