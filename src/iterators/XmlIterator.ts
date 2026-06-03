import { readFileSync } from "fs";
import { UserData } from "../data/UserData";
import { XMLParser } from "fast-xml-parser";

export class XmlIterator implements Iterable<UserData> {
  private users: UserData[] = [];

  constructor(filePath: string) {
    const content = readFileSync(filePath, "utf-8");

    const parser = new XMLParser({
      ignoreAttributes: false,
    });

    const parsed = parser.parse(content);
    const users = parsed.users.user;

    this.users = Array.isArray(users) ? users : [users];
  }

  *[Symbol.iterator](): Generator<UserData> {
    for (const user of this.users) {
      yield {
        id: Number(user.id),
        name: user.name,
        email: user.email,
        phone: user.phone,
      };
    }
  }
}
