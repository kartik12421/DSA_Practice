type TPromiseResolve<T> = (value: T) => void;
type TPromiseReject<T> = (reason: T) => void;

type TPromiseExecuter<T, K> = (
  reject: TPromiseResolve<T>,
  resolve: TPromiseReject<K>,
) => void;

enum PromiseState {
  PENDING = "pending",
  FULLFILLED = "fullfilled",
  REJECTED = "rejected",
}

class MyPromise {
  private _state: PromiseState = PromiseState.PENDING;
  constructor(executor: TPromiseExecuter<T, K>) {
    executer();
  }
}

function customPromise() {
  return new MyPromise((resolve, reject) => {
    //...
    resolve(1);
  });
}
