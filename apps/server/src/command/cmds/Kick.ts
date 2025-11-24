import { Command } from "../Command";
import { Base } from "../../core/Base";
import { Peer } from "../../core/Peer";
import { ROLE } from "../../Constants";
import { Variant } from "growtopia.js";

export default class Kick extends Command {
  constructor(
    public base: Base,
    public peer: Peer,
    public text: string,
    public args: string[]
  ) {
    super(base, peer, text, args);
    this.opt = {
      command:     ["kick"],
      description: "Respawn a player",
      cooldown:    5,
      ratelimit:   1,
      category:    "`oBasic",
      usage:       "/kick <playername>",
      example:     ["/kick player123"],
      permission:  [ROLE.SUPPORTER, ROLE.DEVELOPER]
    };
  }

  public async execute(): Promise<void> {
    const playerName = this.args[0];

    if (!playerName) {
      this.peer.send(Variant.from("OnConsoleMessage", "`4Usage: /kick <playername>"));
      return;
    }

    // Find the target peer
    const targetPeerData = this.base.cache.peers.find(
      (p) => p.name.toLowerCase() === playerName.toLowerCase()
    );

    if (!targetPeerData) {
      this.peer.send(Variant.from("OnConsoleMessage", "`4Player not found."));
      return;
    }

    const targetPeer = new Peer(this.base, targetPeerData.netID);

    // Respawn the player
    targetPeer.respawn();

    this.peer.send(Variant.from("OnConsoleMessage", `\`2Player ${playerName} has been respawned.`));
  }
}