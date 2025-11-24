import { Variant } from "growtopia.js";
import { Base } from "../../core/Base";
import { Peer } from "../../core/Peer";
import { DialogBuilder } from "../../utils/builders/DialogBuilder";
import { type NonEmptyObject } from "type-fest";

export class FriendsDialog {
  constructor(
    public base: Base,
    public peer: Peer
  ) { }

  public async execute(
    _action: NonEmptyObject<Record<string, string>>
  ): Promise<void> {
    const dialog = new DialogBuilder()
      .defaultColor()
      .addLabelWithIcon("`wSocial Portal``", "1366", "big")
      .addSpacer("small")
      .raw("add_custom_button|showguild|image:interface/large/idev_banner.rttex;image_size:300,300;frame:0,0;width:0.19;|\n")
      .raw("add_custom_button|showfriend|image:interface/large/idev_banner.rttex;image_size:300,300;frame:1,0;width:0.19;|\n")
      .raw("add_custom_button|homeworld|image:interface/large/idev_banner.rttex;image_size:300,300;frame:2,0;width:0.19;|\n")
      .raw("add_custom_button|wotd|image:interface/large/idev_banner.rttex;image_size:300,300;frame:1,4;width:0.19;|\n")
      .raw("add_custom_button|redeemmenu|image:interface/large/idev_banner.rttex;image_size:300,300;frame:3,0;width:0.19;|\n")
      .raw("add_custom_button|createworld|image:interface/large/idev_banner.rttex;image_size:300,300;frame:4,0;width:0.19;|\n")
      .raw("add_custom_button|spam|image:interface/large/idev_banner.rttex;image_size:300,300;frame:5,0;width:0.19;|\n")
      .raw("add_custom_button|leaderboard|image:interface/large/idev_banner.rttex;image_size:300,300;frame:6,0;width:0.19;|\n")
      .raw("add_custom_button|telephone|image:interface/large/idev_banner.rttex;image_size:300,300;frame:7,0;width:0.19;|\n")
      .raw("add_custom_button|dailyquest|image:interface/large/idev_banner.rttex;image_size:300,300;frame:8,0;width:0.19;|\n")
      .raw("add_custom_button|upbp|image:interface/large/idev_banner.rttex;image_size:300,300;frame:9,0;width:0.19;|\n")
      .raw("add_custom_button|vbp|image:interface/large/idev_banner.rttex;image_size:300,300;frame:0,1;width:0.19;|\n")
      .raw("add_custom_button|growpedia|image:interface/large/idev_banner.rttex;image_size:300,300;frame:1,1;width:0.19;|\n")
      .raw("add_custom_button|myset|image:interface/large/idev_banner.rttex;image_size:300,300;frame:2,1;width:0.19;|\n")
      .raw("add_custom_button|cheatmenu|image:interface/large/idev_banner.rttex;image_size:300,300;frame:2,5;width:0.19;|\n")
      .raw("add_custom_button|cworld|image:interface/large/idev_banner.rttex;image_size:300,300;frame:3,1;width:0.19;|\n")
      .raw("add_custom_button|removedrop|image:interface/large/idev_banner.rttex;image_size:300,300;frame:4,1;width:0.19;|\n")
      .raw("add_custom_button|gplant|image:interface/large/idev_banner.rttex;image_size:300,300;frame:6,1;width:0.19;|\n")
      .raw("add_custom_button|sellfish|image:interface/large/idev_banner.rttex;image_size:300,300;frame:7,1;width:0.19;|\n")
      .raw("add_custom_button|menu_combiner|image:interface/large/idev_banner.rttex;image_size:300,300;frame:8,1;width:0.19;|\n")
      .raw("add_custom_button|myskin|image:interface/large/idev_banner.rttex;image_size:300,300;frame:9,1;width:0.19;|\n")
      .raw("add_custom_button|spotify_menu|image:interface/large/idev_banner.rttex;image_size:300,300;frame:0,2;width:0.19;|\n")
      .raw("add_custom_button|topup|image:interface/large/idev_banner.rttex;image_size:300,300;frame:1,2;width:0.19;|\n")
      .raw("add_custom_button|verifedworld|image:interface/large/idev_banner.rttex;image_size:300,300;frame:3,2;width:0.19;|\n")
      .raw("add_custom_button|verifedplayer|image:interface/large/idev_banner.rttex;image_size:300,300;frame:2,2;width:0.19;|\n")
      .raw("add_custom_button|banned|image:interface/large/idev_banner.rttex;image_size:300,300;frame:4,2;width:0.19;|\n")
      .raw("add_custom_button|cursed|image:interface/large/idev_banner.rttex;image_size:300,300;frame:5,2;width:0.19;|\n")
      .raw("add_custom_button|muted|image:interface/large/idev_banner.rttex;image_size:300,300;frame:6,2;width:0.19;|\n")
      .raw("add_custom_button|boost|image:interface/large/idev_banner.rttex;image_size:300,300;frame:7,2;width:0.19;|\n")
      .raw("add_custom_button|boostgem|image:interface/large/idev_banner.rttex;image_size:300,300;frame:8,2;width:0.19;|\n")
      .raw("add_custom_button|boostexp|image:interface/large/idev_banner.rttex;image_size:300,300;frame:9,2;width:0.19;|\n")
      .raw("add_custom_button|customwrench|image:interface/large/idev_banner.rttex;image_size:300,300;frame:1,3;width:0.19;|\n")
      .raw("add_custom_button|globalchat|image:interface/large/idev_banner.rttex;image_size:300,300;frame:2,3;width:0.19;|\n")
      .raw("add_custom_button|surging|image:interface/large/idev_banner.rttex;image_size:300,300;frame:3,3;width:0.19;|\n")
      .raw("add_custom_button|geigerexchange|image:interface/large/idev_banner.rttex;image_size:300,300;frame:4,3;width:0.19;|\n")
      .raw("add_custom_button|crystal|image:interface/large/idev_banner.rttex;image_size:300,300;frame:5,3;width:0.19;|\n")
      .raw("add_custom_button|chemicalexchange|image:interface/large/idev_banner.rttex;image_size:300,300;frame:6,3;width:0.19;|\n")
      .raw("add_custom_button|titlecollection|image:interface/large/idev_banner.rttex;image_size:300,300;frame:9,3;width:0.19;|\n")
      .raw("add_custom_button|tokenmarket|image:interface/large/idev_banner.rttex;image_size:300,300;frame:0,4;width:0.19;|\n")
      .raw("add_custom_button|ftools|image:interface/large/idev_banner.rttex;image_size:300,300;frame:2,4;width:0.19;|\n")
      .raw("add_custom_button|gift|image:interface/large/idev_banner.rttex;image_size:300,300;frame:1,5;width:0.19;|\n")
      .raw("add_button_with_icon||END_LIST|noflags|0|0|\n")
      .raw("add_custom_margin|x:0;y:200|\n")
      .addLabelWithIcon("`wProxy Portal", "32", "big")
      .raw("add_custom_button|fastwheel|image:interface/large/idev_banner.rttex;image_size:300,300;frame:3,4;width:0.19;|\n")
      .raw("add_custom_button|fpull|image:interface/large/idev_banner.rttex;image_size:300,300;frame:5,4;width:0.19;|\n")
      .raw("add_custom_button|fdrop|image:interface/large/idev_banner.rttex;image_size:300,300;frame:6,4;width:0.19;|\n")
      .raw("add_custom_button|qememode|image:interface/large/idev_banner.rttex;image_size:300,300;frame:7,4;width:0.19;|\n")
      .raw("add_custom_button|rememode|image:interface/large/idev_banner.rttex;image_size:300,300;frame:8,4;width:0.19;|\n")
      .raw("add_button_with_icon||END_LIST|noflags|0|0|\n")
      .raw("add_custom_margin|x:0;y:20|\n")
      .addLabelWithIcon("`wBank Portal", "1008", "big")
      .raw("add_custom_button|bankcommand|image:interface/large/idev_banner.rttex;image_size:300,300;frame:9,4;width:0.19;|\n")
      .raw("add_custom_button|transfercommand|image:interface/large/idev_banner.rttex;image_size:300,300;frame:0,5;width:0.19;|\n")
      .raw("add_button_with_icon||END_LIST|noflags|0|0|\n")
      .raw("add_custom_margin|x:0;y:200|\n")
      .addLabelWithIcon("`wArtificial Intelligence", "9726", "big")
      .raw("add_custom_button|asking_ai|image:interface/large/idev_banner.rttex;image_size:300,300;frame:3,5;width:0.19;|\n")
      .endDialog("socialportal", "", "")
      .str();

    this.peer.send(
      Variant.from("OnDialogRequest", dialog)
    );
  }
}