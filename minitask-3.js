const pembayaran = 31000;
const totalUang = 100000;
let totalKembali = 0;
let totalKembali2 = 0;
let i = 0;

let uang = [50000, 10000, 5000, 2000, 1000];

console.log('Uang = Rp.' + totalUang);
console.log('Pembayaran = Rp.' + pembayaran);

let kembalian = totalUang - pembayaran;
console.log('Total Kembalian = Rp.' + kembalian);

for (let i = 0; i < uang.length; i++) {
  let lembar = 0;
  while (uang[i] <= kembalian) {
    kembalian = kembalian - uang[i];
    lembar++;
  }
  if (lembar >= 1) {
    console.log('Uang Kembalian = Rp.' + uang[i] + '  ' + lembar + ' Lembar');
  }
}
