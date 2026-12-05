import { TitleCasePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'replaceCategory'
})
export class ReplaceCategoryPipe implements PipeTransform {

  private titleCase = new TitleCasePipe()

  transform(value: string,): string {
    if(!value)
      return ''

    const replacedValue = value.replace(/_/g, ' ')
    return this.titleCase.transform(replacedValue)
  }

}
