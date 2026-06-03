import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class CsvIterator implements Iterable<UserData> {
  private users: UserData[] = [];

  constructor(filePath: string) {
    const content = readFileSync(filePath, "utf-8");
    const lines = content.trim().split("\n");

    const rows = lines.slice(1);

    this.users = rows.map((row) => {
      const [id, name, email, phone] = row.split(",");

      return {
        id: Number(id),
        name,
        email,
        phone,
      };
    });
  }

  *[Symbol.iterator](): Generator<UserData> {
    for (const user of this.users) {
      yield user;
    }
  }
}
