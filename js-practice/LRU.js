class LRUCache {
  constructor(capacity) {
    //code
    this.capacity = Number(capacity);
    this.length = 0;
    this.map = new this.map(); //<key>: <node adress>
    this.head = null;
    this.tail = null;
  }

  removeNode(node) {
    if (node.prev) {
      node.prev.next = node.next;
    }

    if (node.next) {
      node.next.prev = node.prev;
    }

    if (node === this.head) {
      this.head = node.next;
    }

    if (node === this.tail) {
      this.tail = node.prev;
    }
  }

  get(key) {
    //
  }

  put(key, value) {
    //if key already exists
    if (this.map.has(key)) {
      //remover older node
      this.removeNode(this.map.get(key));
    }

    const node = {
      next: this.head,
      prev: null,
      value,
    };

    this.map.set(key, node);
    this.head = node;
    this.length += 1;
  }
}

const cache = new LRUCache(2);
cache.put(1, 10);
cache.put(2, 20);
console.log(cache.get(1)); //10
cache.put(3, 30); //remove key 2
console.log(cache.get(2)); //-1
