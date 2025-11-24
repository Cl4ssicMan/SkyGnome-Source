import { Command } from "../Command";
import { Base } from "../../core/Base";
import { Peer } from "../../core/Peer";
import { ROLE } from "../../Constants";
import { Variant } from "growtopia.js";
import { DialogBuilder } from "../../utils/builders/DialogBuilder";

export default class ScanWorld extends Command {
  constructor(
    public base: Base,
    public peer: Peer,
    public text: string,
    public args: string[]
  ) {
    super(base, peer, text, args);
    this.opt = {
      command: ["scanworld"],
      description: "Scan the world for items",
      cooldown: 5,
      ratelimit: 1,
      category: "`oBasic",
      usage: "/scanworld",
      example: ["/scanworld"],
      permission: [ROLE.BASIC, ROLE.SUPPORTER, ROLE.DEVELOPER]
    };
  }

  public async execute(): Promise<void> {
    const world = this.peer.currentWorld();
    if (!world) return;

    const dialog = new DialogBuilder()
      .defaultColor()
      .addLabelWithIcon("World Scanner Tools", "14922", "big")
      .addSpacer("small")
      .addTextBox("World Foreground :")
      .addTextBox("Tap Icon Item For Change Item");

    const fgCount = new Map<number, number>();
    const bgCount = new Map<number, number>();
    const dropCount = new Map<number, number>();

    for (const block of world.data.blocks) {
      if (block.fg) {
        fgCount.set(block.fg, (fgCount.get(block.fg) || 0) + 1);
      }
      if (block.bg) {
        bgCount.set(block.bg, (bgCount.get(block.bg) || 0) + 1);
      }
    }

    for (const [fgId, totalItem] of fgCount) {
      if (fgId > 0) {
        const item = this.base.items.metadata.items.find(i => i.id === fgId);
        if (item) {
          dialog.addButtonWithIcon(`editworld_fg_${fgId}`, fgId, `\`2${totalItem} \`0${item.name}`, "staticBlueFrame", fgId);
        }
      }
    }

    dialog
      .addSpacer("big")
      .addTextBox("World Background :")
      .addTextBox("Tap Icon Item For Change Item");

    for (const [bgId, totalItem] of bgCount) {
      if (bgId > 0) {
        const item = this.base.items.metadata.items.find(i => i.id === bgId);
        if (item) {
          dialog.addButtonWithIcon(`editworld_bg_${bgId}`, bgId, `\`2${totalItem} \`0${item.name}`, "staticBlueFrame", bgId);
        }
      }
    }

    dialog
      .addSpacer("big")
      .addTextBox("World Floating Item :")
      .addTextBox("Tap Icon Item For Remove Item");

    for (const drop of world.data.dropped.items) {
      dropCount.set(drop.id, (dropCount.get(drop.id) || 0) + drop.amount);
    }

    for (const [itemId, totalQty] of dropCount) {
      if (itemId > 0) {
        const item = this.base.items.metadata.items.find(i => i.id === itemId);
        if (item) {
          dialog.addButtonWithIcon(`remove_item_world_${itemId}`, itemId, `\`2${totalQty} \`0${item.name}`, "staticBlueFrame", itemId);
        }
      }
    }

    dialog.endDialog("scanworld_end", "OK", "");

    this.peer.send(Variant.from("OnDialogRequest", dialog.str()));
  }
}