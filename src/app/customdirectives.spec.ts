import { ElementRef, TemplateRef, ViewContainerRef } from '@angular/core';
import { Customdirectives } from './customdirectives';



describe('Customdirectives', () => {
  it('should create an instance', () => {

      const templateRefMock = {} as TemplateRef<any>;
      const viewContainerRefMock = {
      createEmbeddedView: jasmine.createSpy('createEmbeddedView'),
      clear: jasmine.createSpy('clear')
    } as unknown as ViewContainerRef;

    const directive = new Customdirectives( templateRefMock,viewContainerRefMock );
    expect(directive).toBeTruthy();
  });
});
