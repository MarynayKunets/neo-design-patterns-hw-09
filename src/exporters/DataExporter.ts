import { UserData } from "../data/UserData";

export abstract class DataExporter {
  protected data: UserData[] = [];
  protected result: string = "";

  public async export(): Promise<void> {
    await this.load();
    this.transform();
    this.beforeRender();
    this.result = this.render();
    this.afterRender();
    this.save();
  }

  protected async load(): Promise<void> {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Failed to load users data");
    }

    const users = await response.json();

    this.data = users as UserData[];
  }

  protected transform(): void {
    this.data = this.data
      .map((user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  protected beforeRender(): void {
    // hook
  }

  protected afterRender(): void {
    // hook
  }

  protected abstract render(): string;

  protected abstract save(): void;
}
