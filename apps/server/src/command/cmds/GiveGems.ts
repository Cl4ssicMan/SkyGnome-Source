import { Command } from "../Command";
import { Base } from "../../core/Base";
import { Peer } from "../../core/Peer";
import { ROLE } from "../../Constants";
import { Variant } from "growtopia.js";

export default class GiveGems extends Command {
  constructor(
    public base: Base,
    public peer: Peer,
    public text: string,
    public args: string[]
  ) {
    super(base, peer, text, args);
    this.opt = {
      command:     ["givegems", "setgems"],
      description: "Give or set gems to a player",
      cooldown:    5,
      ratelimit:   1,
      category:    "`oBasic",
      usage:       "/givegems <playername> <amount> or /setgems <playername> <amount>",
      example:     ["/givegems player 100", "/setgems player 1000"],
      permission:  [ROLE.BASIC, ROLE.SUPPORTER, ROLE.DEVELOPER],
    };
  }

  public async execute(): Promise<void> {
    const isSetGems = this.text.startsWith("/setgems");
    const commandName = isSetGems ? "setgems" : "givegems";
    const action = isSetGems ? "Set" : "Gave";
    const actionLower = isSetGems ? "Set" : "Gave";

    if (this.args.length < 2) {
      return this.peer.send(
        Variant.from("OnConsoleMessage", `\`4[\`0Usage: /${commandName} playername amount\`4]`)
      );
    }

    const role = this.args[0];
    const amountStr = this.args[1];

    if (!/^\d+$/.test(amountStr)) {
      return this.peer.send(
        Variant.from("OnConsoleMessage", "`4[`0Please Enter Only Digits.`4]")
      );
    }

    let amount = 0;
    try {
      amount = parseInt(amountStr);
      if (amount > 2500000000) {
        return this.peer.send(
          Variant.from("OnConsoleMessage", "`4[`0Amount is too large.`4]")
        );
      }
    } catch {
      return this.peer.send(
        Variant.from("OnConsoleMessage", "`4[`0Please Enter a Valid Number.`4]")
      );
    }

    if (!role || !amountStr) {
      return this.peer.send(
        Variant.from("OnConsoleMessage", `\`4[\`0Usage: /${commandName} playername amount\`4]`)
      );
    }

    // Find the target peer
    const targetPeerData = this.base.cache.peers.find(
      (p) => p.name.toLowerCase() === role.toLowerCase()
    );

    if (!targetPeerData) {
      return this.peer.send(
        Variant.from("OnConsoleMessage", "`4[`0Player not found.`4]")
      );
    }

    const targetPeer = new Peer(this.base, targetPeerData.netID);

    if (isSetGems) {
      targetPeer.data.gems = amount;
    } else {
      targetPeer.data.gems += amount;
    }

    // Update gems
    targetPeer.setGems(targetPeer.data.gems);

    // Save to database
    targetPeer.saveToDatabase();

    // Send messages
    this.peer.send(
      Variant.from("OnConsoleMessage", `\`2>> \`0Successfully ${actionLower} ${amount} Gems To ${role}\`2`)
    );

    targetPeer.send(
      Variant.from("OnConsoleMessage", `\`2>> \`0Your Gems ${actionLower} ${amount} From ${this.peer.data.displayName}\`2`)
    );
  }
}