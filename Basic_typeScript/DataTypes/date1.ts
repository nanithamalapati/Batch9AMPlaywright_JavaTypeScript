/*const getSystemDateFormat = (): string => {
  const formatter = new Intl.DateTimeFormat();
  // Use a fixed date to ensure predictable part identification
  const parts = formatter.formatToParts(new Date(2021, 11, 25)); 
  
  return parts
    .map(part => {
      switch (part.type) {
        case 'day': return 'DD';
        case 'month': return 'MM';
        case 'year': return 'YYYY';
        case 'literal': return part.value;
        default: return '';
      }
    })
    .join('');
}

console.log(getSystemDateFormat());*/

const date = new Date();
console.log(date.getDate());
console.log(date.toLocaleDateString());


