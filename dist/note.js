class Note {
    constructor(id, title, content, userId) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = userId;
    }
    preview() {
        return { content: this.content, id: this.id, title: this.title, userId: this.userId };
    }
}
export {};
//# sourceMappingURL=note.js.map