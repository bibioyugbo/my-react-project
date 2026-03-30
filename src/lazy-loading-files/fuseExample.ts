// fuseExample.ts
export default class Fuse {
    items: string[];

    constructor(items: string[]) {
        this.items = items;
    }

    // Simple "fuzzy search": finds items containing the query string
    search(query: string) {
        return this.items.filter(item =>
            item.toLowerCase().includes(query.toLowerCase())
        );
    }
}