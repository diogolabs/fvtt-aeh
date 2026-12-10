import { AEH } from "../constants.mjs";

const { ItemSheetV2 } = foundry.applications.sheets;
const { HandlebarsApplicationMixin } = foundry.applications.api;

const ITEM_TYPE_LABELS = {
  pericia: "Perícia",
  qualidade: "Qualidade",
  feitico: "Feitiço",
  arma: "Arma",
  armadura: "Armadura / Escudo",
  equipamento: "Pertence / Equipamento",
  artefato: "Artefato / Alquimia",
  armadilha: "Armadilha",
  meta: "Meta / Campanha",
  reacao: "Reação de Adversário"
};

export class AehItemSheet extends HandlebarsApplicationMixin(ItemSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["aeh", "themed", "theme-light", "sheet", "item"],
    position: { width: 540, height: 540 },
    window: { resizable: true },
    form: { submitOnChange: true, closeOnSubmit: false },
    actions: {
      editImage: AehItemSheet.#onEditImage,
      postToChat: AehItemSheet.#onPostToChat
    }
  };

  static PARTS = {
    form: {
      template: "systems/aeh/templates/item-sheet.hbs",
      scrollable: [".aeh-item-body"]
    }
  };

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    return {
      ...context,
      item: this.document,
      system: this.document.system,
      typeLabel: ITEM_TYPE_LABELS[this.document.type] || this.document.type,
      atributos: AEH.ATRIBUTOS,
      pericias: AEH.PERICIAS,
      efeitosArmadilha: AEH.EFEITOS_ARMADILHA,
      portesAnimal: AEH.PORTES_ANIMAL
    };
  }

  _onRender(context, options) {
    super._onRender(context, options);
    game.aeh?.applyHiborianThemeToElement?.(this.element);
  }

  static async #onEditImage(event, target) {
    const attr = target.dataset.edit || "img";
    const current = foundry.utils.getProperty(this.document, attr);
    const FilePickerCls = foundry.applications?.apps?.FilePicker?.implementation ?? FilePicker;
    const fp = new FilePickerCls({
      type: "image",
      current,
      callback: (path) => this.document.update({ [attr]: path })
    });
    return fp.browse();
  }

  static async #onPostToChat() {
    return this.document.postToChat();
  }
}
