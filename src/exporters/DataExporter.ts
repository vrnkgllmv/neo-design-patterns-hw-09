import { UserData } from '../data/UserData';

export abstract class DataExporter {
  protected rawData: any[] = [];
  protected users: UserData[] = [];
  protected result: string = '';

  /**
   * The Template Method defining the skeleton of the algorithm.
   */
  public async export(): Promise<void> {
    await this.load();
    this.transform();
    this.beforeRender();
    this.render();
    this.afterRender();
    await this.save();
  }

  /**
   * Mandatory step: Loads data from the public users API.
   */
  protected async load(): Promise<void> {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
      throw new Error(`Failed to fetch user data: ${response.statusText}`);
    }
    this.rawData = await response.json();
  }

  /**
   * Mandatory step: Selects required fields (id, name, email, phone) and sorts alphabetically by name.
   */
  protected transform(): void {
    this.users = this.rawData.map((user: any) => ({
      id: Number(user.id),
      name: String(user.name),
      email: String(user.email),
      phone: String(user.phone)
    }));
    this.users.sort((a, b) => a.name.localeCompare(b.name));
  }

  /**
   * Hook method: Optional step executed before rendering.
   */
  protected beforeRender(): void {
    // Empty implementation by default
  }

  /**
   * Abstract step: Formats data into target structure.
   */
  protected abstract render(): void;

  /**
   * Hook method: Optional step executed after rendering.
   */
  protected afterRender(): void {
    // Empty implementation by default
  }

  /**
   * Abstract step: Saves the formatted result to a file.
   */
  protected abstract save(): Promise<void>;
}
