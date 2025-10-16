import { Pipe, PipeTransform } from '@angular/core';
@Pipe({
 name: 'sortBy'
})
export class SortByPipe implements PipeTransform {
 transform<T>(array: T[] | null | undefined, field: keyof T, ascending: boolean = true): T[] {
   if (!array) return [];
   return array.slice().sort((a, b) => {
     const aValue = a[field];
     const bValue = b[field];
     if (aValue == null) return 1;
     if (bValue == null) return -1;
     if (aValue < bValue) return ascending ? -1 : 1;
     if (aValue > bValue) return ascending ? 1 : -1;
     return 0;
   });
 }
}