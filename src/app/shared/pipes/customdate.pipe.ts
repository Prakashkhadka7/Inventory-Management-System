import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'customdatePipe',
})
export class CustomdatePipe implements PipeTransform {
  transform(value: any) {
    // var datePipe = new DatePipe('en-US');
    // value = datePipe.transform(value, 'dd/MM/yyyy');
    // return value;
    if (value) {
      // value = JSON.parse(value);
      let formattedDate = `${value.year}/${value.month}/${value.day}`;
      // let formattedDate = ${value.year}/${value.month + 1}/${value.day}`;
      console.log(formattedDate);
      return formattedDate;
    }
  }
}
