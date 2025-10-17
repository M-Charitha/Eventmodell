import { Pipe, PipeTransform } from '@angular/core';

import { EventModel } from 'src/models'; // ✅ import your model

@Pipe({

  name: 'sortBy'

})

export class SortByPipe implements PipeTransform {

  transform<T extends Partial<EventModel>>(array: T[] | null | undefined, field: keyof EventModel, ascending: boolean = true): T[] {

    if (!array || array.length === 0) return [];

    return array.slice().sort((a, b) => {

      const aValue = a[field];

      const bValue = b[field];

      if (aValue == null) return 1;

      if (bValue == null) return -1;

      // handle dates safely

      if (field.toLowerCase().includes('date')) {

        const aTime = new Date(aValue as any).getTime();

        const bTime = new Date(bValue as any).getTime();

        return ascending ? aTime - bTime : bTime - aTime;

      }

      // normal value comparison

      if (aValue < bValue) return ascending ? -1 : 1;

      if (aValue > bValue) return ascending ? 1 : -1;

      return 0;

    });

  }

}
 