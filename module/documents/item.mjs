import { AEH } from "../constants.mjs";

export class AehItem extends Item {
  /**
   * Publica os detalhes do Item no Chat com visual temático da Era Hiboriana.
   */
  async postToChat() {
    const sys = this.system;
    let detalhes = "";

    if (this.type === "pericia") {
      const bonus = sys.perito ? "+4 (Perito)" : "+2";
      detalhes = `<p><strong>Perícia (${bonus}):</strong> Livre de Atributo (definido na hora do teste)</p>`;
    } else if (this.type === "qualidade") {
      const mods = [];
      if (sys.bonusSaude) mods.push(`+${sys.bonusSaude} Saúde`);
      if (sys.bonusPostura) mods.push(`+${sys.bonusPostura} Postura`);
      if (sys.bonusVontade) mods.push(`+${sys.bonusVontade} Vontade`);
      if (sys.bonusRD) mods.push(`+${sys.bonusRD} RD`);
      if (sys.bonusTeste) mods.push(`+${sys.bonusTeste} Teste`);
      if (sys.concedeVantagem) mods.push("Vantagem");
      detalhes = `<p><strong>Qualidade ${sys.tipo === "ativa" ? "Ativa" : "Passiva"}</strong>${sys.detalhe ? ` — <em>${foundry.utils.escapeHTML(sys.detalhe)}</em>` : ""}${mods.length ? ` (${mods.join(", ")})` : ""}</p>`;
    } else if (this.type === "feitico") {
      const attrLabel = AEH.ATRIBUTOS[sys.atributo]?.label || sys.atributo;
      const extras = [];
      if (sys.custoFome > 0) extras.push(`+${sys.custoFome} Fome`);
      if (sys.custoLoucura > 0) extras.push(`+${sys.custoLoucura} Loucura`);
      if (sys.domSobrenatural) extras.push("Dom Sobrenatural (½ Vontade)");
      detalhes = `<p><strong>Atributo:</strong> ${attrLabel} | <strong>Custo:</strong> ${sys.custoTexto || sys.custoVontade} Vontade${extras.length ? ` (${extras.join(", ")})` : ""}</p>`;
    } else if (this.type === "arma") {
      const danoStr = sys.tipoDano === "fixo" ? `${sys.danoFixo}` : sys.tipoDano === "nenhum" ? "Especial (sem dano direto)" : `Corpo + ${sys.bonusDano}`;
      const props = [];
      if (sys.leve) props.push("Leve");
      if (sys.pesada) props.push("Pesada");
      if (sys.duasMaos) props.push("Duas Mãos");
      if (sys.agarrar) props.push("Agarrar");
      if (sys.enredar) props.push("Enredar");
      if (sys.retorno) props.push("Retorno");
      if (sys.veneno) props.push("Veneno");
      detalhes = `<p><strong>Alcance:</strong> ${sys.alcance === "distancia" ? "Combate à Distância" : "Combate Corporal"} | <strong>Dano:</strong> ${danoStr}${props.length ? ` | <strong>Características:</strong> ${props.join(", ")}` : ""}</p>`;
    } else if (this.type === "armadura") {
      const props = [];
      if (sys.leve) props.push("Leve");
      if (sys.pesada) props.push("Pesada");
      if (sys.escudo) props.push("Escudo");
      if (sys.desajeitada) props.push("Desajeitada");
      if (sys.combate) props.push("Combate (Corpo +1)");
      detalhes = `<p><strong>Resistência a Dano:</strong> -${sys.resistenciaDano}${props.length ? ` | ${props.join(", ")}` : ""}</p>`;
    } else if (this.type === "artefato") {
      detalhes = `<p><strong>${sys.categoria === "alquimia" ? "Alquimia / Lótus" : "Artefato de Poder"}</strong> | <strong>Valor:</strong> ${foundry.utils.escapeHTML(sys.custo || "-")}${sys.cargas > 0 ? ` | <strong>Cargas:</strong> ${sys.cargas}` : ""}</p>`;
    } else if (this.type === "armadilha") {
      detalhes = `<p><strong>Efeito:</strong> ${AEH.EFEITOS_ARMADILHA[sys.efeito]?.label || sys.efeito} (Bônus de Poder: +${sys.bonusPoder})</p>`;
    } else if (this.type === "reacao") {
      const attrLabel = AEH.ATRIBUTOS[sys.atributoDefesa]?.label || sys.atributoDefesa || "Corpo";
      const testeTxt = sys.exigeTeste
        ? (sys.periciaDefesa ? `${attrLabel} (${sys.periciaDefesa})` : `${attrLabel}`)
        : "Sem teste de defesa";
      detalhes = `<p><strong>Dado:</strong> ${foundry.utils.escapeHTML(sys.dado || "1d10")} | <strong>Faixa:</strong> ${foundry.utils.escapeHTML(sys.faixa || "1-10")} | <strong>Dano:</strong> ${Number(sys.dano || 0)} | <strong>Defesa:</strong> ${foundry.utils.escapeHTML(testeTxt)}</p>`;
    }

    const content = `
      <div class="aeh-chat-card">
        <header class="aeh-card-header">
          <h3>${foundry.utils.escapeHTML(this.name)}</h3>
        </header>
        <div class="aeh-card-effect">
          ${detalhes}
          <div>${sys.descricao || ""}</div>
        </div>
      </div>
    `;

    return ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      content
    });
  }
}
