import { Command } from "../Command";
import { Base } from "../../core/Base";
import { Peer } from "../../core/Peer";
import { ROLE, ActionTypes } from "../../Constants";
import { Variant } from "growtopia.js";
import { World } from "../../core/World";
import { ItemDefinition } from "grow-items";

export default class ChangeBackground extends Command {
  constructor(
    public base: Base,
    public peer: Peer,
    public text: string,
    public args: string[]
  ) {
    super(base, peer, text, args);
    this.opt = {
      command:     ["changebg"],
      description: "Change the current world's background to a specified background id.",
      cooldown:    5,
      ratelimit:   1,
      category:    "`oBasic",
      usage:       "/changebg <background id>",
      example:     ["/changebg 1234"],
      permission:  [ROLE.DEVELOPER]
    };
  }

  public async execute(): Promise<void> {
    if (this.args.length) {
      const bgId = parseInt(this.args[0]);
      if (isNaN(bgId)) {
        this.peer.send(Variant.from("OnConsoleMessage", "`4Usage: /changebg <background id>"));
        return;
      }
      const itemMeta = this.base.items.metadata.items.get(bgId.toString());
      if (!itemMeta || itemMeta.type !== ActionTypes.BACKGROUND) {
        this.peer.send(Variant.from("OnConsoleMessage", "`4Invalid background id."));
        return;
      }
      const currentWorld = this.peer.currentWorld();
      if (currentWorld) {
        for (const block of currentWorld.data.blocks) {
          block.bg = bgId;
        }
        await currentWorld.saveToCache();
        await currentWorld.saveToDatabase();
        this.peer.send(Variant.from("OnConsoleMessage", `Changed world background to ${itemMeta.name}.`));
        currentWorld.every((p) => {
          currentWorld.leave(p);
        });
      }
    } else {
      this.peer.send(Variant.from("OnConsoleMessage", "`4Usage: /changebg <background id>"));
    }
  }
}