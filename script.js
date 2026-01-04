let capacity = 4;
let cache = new Map();
let hits = 0;
let misses = 0;

const cacheContainer = document.getElementById("cacheContainer");
const hitsEl = document.getElementById("hits");
const missesEl = document.getElementById("misses");
const currentCapacityEl = document.getElementById("currentCapacity");
const infoText = document.getElementById("infoText");

function renderCache(highlightKey = null, isHit = true) {
    cacheContainer.innerHTML = "";
    Array.from(cache.entries()).forEach(([key, value]) => {
        const div = document.createElement("div");
        div.className = "cache-slot";
        div.innerHTML = `<strong>${key}</strong><br>${value}`;
        if (highlightKey && key === highlightKey) {
            div.classList.add(isHit ? "hit" : "miss");
            setTimeout(() => div.classList.remove(isHit ? "hit" : "miss"), 500);
        }
        cacheContainer.appendChild(div);
    });
}

function setCapacity() {
    const newCapacity = parseInt(document.getElementById("capacityInput").value);
    if (isNaN(newCapacity) || newCapacity < 1) return alert("Enter a valid capacity ≥ 1");
    capacity = newCapacity;
    currentCapacityEl.textContent = capacity;

    while (cache.size > capacity) {
        const firstKey = cache.keys().next().value;
        cache.delete(firstKey);
    }

    infoText.textContent = `Cache capacity set to ${capacity}.`;
    renderCache();
}

function addKey() {
    const key = document.getElementById("keyInput").value.trim();
    const value = document.getElementById("valueInput").value.trim();
    if (!key || !value) return alert("Please enter both key and value");

    if (cache.has(key)) {
        cache.delete(key);
        infoText.textContent = `Key "${key}" updated and moved to most recently used.`;
    } else if (cache.size >= capacity) {
        const firstKey = cache.keys().next().value;
        cache.delete(firstKey);
        infoText.textContent = `Cache full. Least recently used key "${firstKey}" evicted. Added "${key}".`;
    } else {
        infoText.textContent = `Key "${key}" added to cache.`;
    }

    cache.set(key, value);
    renderCache();
}

function getKey() {
    const key = document.getElementById("keyInput").value.trim();
    if (!key) return alert("Please enter key to get");

    let isHit = false;

    if (cache.has(key)) {
        hits++;
        const value = cache.get(key);
        cache.delete(key);
        cache.set(key, value); // MRU
        isHit = true;
        infoText.textContent = `Cache Hit! Key "${key}" found and moved to most recently used.`;
    } else {
        misses++;
        infoText.textContent = `Cache Miss! Key "${key}" not found in cache.`;
    }

    hitsEl.textContent = hits;
    missesEl.textContent = misses;
    renderCache(key, isHit);
}
