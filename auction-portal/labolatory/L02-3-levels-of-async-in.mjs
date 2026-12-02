import { Observable, Subject } from 'rxjs';

/* 
// LEVEL #1
// 1 Callback:
const button = document.querySelector('button');

// CONSUMER:
button?.addEventListener('click', (ev) => {
  console.log('Button clicked!', ev.clientX);
}); 
*/

// LEVEL #2
// 2 Promise
// PROVIDER:
const oddDay = new Promise((resolve, reject) => {
  const date = new Date();
  if ((new Date().getDay() - 1) % 2) {
    resolve('Day is odd');
  } else {
    reject(new Error('Day is even'));
  }
});

async function getDay() {
  if ((new Date().getDay() - 1) % 2) {
    return 'Day is odd';
  }
  throw new Error('Day is even');
}

// CONSUMER:
oddDay
  .then((value) => {
    console.log(value);
  })
  .catch((err) => {
    console.log(err);
  });

try {
  const value = await oddDay;
  console.log(value);
} catch (e) {
  console.error(e?.message);
}

// LEVEL #3 Obserable
//

// PROVIDER:
// cold stream
const dayProvider = new Observable((subscriber) => {
  if ((new Date().getDay() - 1) % 2) {
    subscriber.next('Day is odd');
    subscriber.next('Day is really odd');
  } else {
    subscriber.error(new Error('Day is even'));
  }
  subscriber.complete();
});

// hot stream (.next na zewnątrz, działa jak EventEmitter)
// PROVIDER:
const myEmission = new Subject()

myEmission.next('Hello')

// CONSUMER
myEmission.subscribe((val) => {
  console.log('collected', val);
})

// teraz CONSUMER powyżej odbierze
myEmission.next('Hello 2')


// Realizacja "Observer" pattern

// CONSUMER:
dayProvider.subscribe({
  next: (value) => {
    console.log('wartość', value);
  },
  error: (e) => {
    console.error('error', e.message);
  },
  complete: () => {
    console.log('COMPLETED!');
  },
});

// CONSUMER #2:
dayProvider.subscribe({
  next: (value) => {
    console.log('#2 wartość', value);
  },
  error: (e) => {
    console.error('#2 error', e.message);
  },
  complete: () => {
    console.log('#2 COMPLETED!');
  },
});

// CONSUMER #3:
dayProvider.subscribe({
  next: (value) => {
    console.log('#3 wartość', value);
  },
  error: (e) => {
    console.error('#3 error', e.message);
  },
  complete: () => {
    console.log('#3 COMPLETED!');
  },
});
