import { Block } from "../../Block";

export class TimeDelay extends Block {
  constructor(name: string) {
    super(name);
  }

  override start(): void {
    setTimeout(() => {
      this.end();
    }, 1000);
  }
}
