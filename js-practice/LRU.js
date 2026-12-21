class LRUCache {
    constructor(capacity) {
        //code
    }

    get(key) {
        //
    }

    put(key, value) {
        //
    }
}

const cache = new LRUCache(2);
cache.put(1, 10)
cache.put(2, 20)
console.log(cache.get(1)) //10
cache.put(3, 30) //remove key 2
console.log(cache.get(2)) //-1