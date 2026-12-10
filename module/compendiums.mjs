import { AEH } from "./constants.mjs";

async function populatePackIfEmpty(packId, docClass, docsData, label) {
  const pack = game.packs?.get(packId);
  if (!pack) return;
  await pack.getIndex();
  if (pack.index.size > 0) return;

  const wasLocked = pack.locked;
  if (wasLocked) await pack.configure({ locked: false });
  await docClass.createDocuments(docsData, { pack: packId });
  if (wasLocked) await pack.configure({ locked: true });
  console.log(`AEH | Compêndio de ${label} populado com ${docsData.length} registros.`);
}

/**
 * Popula automaticamente os 10 compêndios do sistema Aventuras na Era Hiboriana
 * na primeira inicialização como GM caso estejam vazios.
 */
export async function ensureSystemCompendiumsPopulated() {
  if (!game.user?.isGM) return;

  try {
    await populatePackIfEmpty(
      "aeh.pericias",
      Item,
      Object.values(AEH.PERICIAS).map((p) => ({
        name: p.label,
        type: "pericia",
        img: p.key === "feiticaria" ? "icons/svg/daze.svg" : "icons/svg/book.svg",
        system: { slug: p.key, perito: false, descricao: p.descricao }
      })),
      "Perícias"
    );

    await populatePackIfEmpty(
      "aeh.qualidades",
      Item,
      AEH.QUALIDADES.map((q) => ({
        name: q.nome,
        type: "qualidade",
        img: "icons/svg/upgrade.svg",
        system: {
          slug: q.slug,
          tipo: q.tipo || "passiva",
          bonusSaude: q.bonusSaude ?? 0,
          bonusPostura: q.bonusPostura ?? 0,
          bonusVontade: q.bonusVontade ?? 0,
          bonusRD: q.bonusRD ?? 0,
          bonusTeste: q.bonusTeste ?? 0,
          concedeVantagem: Boolean(q.concedeVantagem),
          descricao: q.descricao
        }
      })),
      "Qualidades"
    );

    await populatePackIfEmpty(
      "aeh.feiticos",
      Item,
      AEH.FEITICOS.map((f) => ({
        name: f.nome,
        type: "feitico",
        img: "icons/svg/lightning.svg",
        system: {
          atributo: f.atributo,
          custoVontade: f.custoVontade,
          custoTexto: f.custoTexto,
          custoFome: f.custoFome ?? 0,
          custoLoucura: f.custoLoucura ?? 0,
          domSobrenatural: false,
          descricao: f.descricao
        }
      })),
      "Feitiços"
    );

    await populatePackIfEmpty(
      "aeh.armas",
      Item,
      AEH.ARMAS_PADRAO.map((a) => ({
        name: a.nome,
        type: "arma",
        img: a.alcance === "distancia" ? "icons/svg/target.svg" : "icons/svg/sword.svg",
        system: {
          alcance: a.alcance || "corporal",
          tipoDano: a.tipoDano || "corpo",
          bonusDano: a.bonusDano ?? 0,
          danoFixo: a.danoFixo ?? 0,
          leve: Boolean(a.leve),
          pesada: Boolean(a.pesada),
          duasMaos: Boolean(a.duasMaos),
          agarrar: Boolean(a.agarrar),
          enredar: Boolean(a.enredar),
          retorno: Boolean(a.retorno),
          veneno: Boolean(a.veneno),
          usaMunicao: Boolean(a.usaMunicao),
          municao: a.municao ?? 0,
          equipada: true,
          custo: a.custo ?? 0,
          descricao: a.descricao || ""
        }
      })),
      "Armas"
    );

    await populatePackIfEmpty(
      "aeh.armaduras",
      Item,
      AEH.ARMADURAS_PADRAO.map((arm) => ({
        name: arm.nome,
        type: "armadura",
        img: "icons/svg/shield.svg",
        system: {
          resistenciaDano: arm.resistenciaDano ?? 0,
          desajeitada: Boolean(arm.desajeitada),
          leve: Boolean(arm.leve),
          pesada: Boolean(arm.pesada),
          escudo: Boolean(arm.escudo),
          combate: Boolean(arm.combate),
          equipada: true,
          custo: arm.custo ?? 0,
          descricao: arm.descricao || ""
        }
      })),
      "Armaduras e Escudos"
    );

    await populatePackIfEmpty(
      "aeh.artefatos",
      Item,
      AEH.ARTEFATOS_PADRAO.map((art) => ({
        name: art.nome,
        type: "artefato",
        img: art.categoria === "alquimia" ? "icons/svg/poison.svg" : "icons/svg/aura.svg",
        system: {
          categoria: art.categoria || "artefato",
          custo: art.custo || "1.000 Moedas",
          cargas: art.cargas ?? 0,
          reduzCustoVontade: art.reduzCustoVontade ?? 0,
          concedeVantagemFeiticaria: Boolean(art.concedeVantagemFeiticaria),
          equipado: true,
          descricao: art.descricao || ""
        }
      })),
      "Artefatos e Alquimia"
    );

    await populatePackIfEmpty(
      "aeh.equipamentos",
      Item,
      AEH.EQUIPAMENTOS_PADRAO.map((eq) => ({
        name: eq.nome,
        type: "equipamento",
        img: eq.categoria === "consumivel" ? "icons/svg/item-bag.svg" : "icons/svg/chest.svg",
        system: {
          categoria: eq.categoria || "item",
          quantidade: 1,
          custo: eq.custo ?? 0,
          efeitoConsumivel: eq.efeitoConsumivel || "",
          descricao: eq.descricao || ""
        }
      })),
      "Equipamentos e Consumíveis"
    );

    await populatePackIfEmpty(
      "aeh.vestuario",
      Item,
      AEH.VESTUARIO_PADRAO.map((v) => ({
        name: v.nome,
        type: "equipamento",
        img: "icons/svg/cloak.svg",
        system: {
          categoria: "vestuario",
          quantidade: 1,
          custo: v.custo ?? 0,
          equipado: true,
          descricao: v.descricao || ""
        }
      })),
      "Vestuário"
    );

    await populatePackIfEmpty(
      "aeh.animais",
      Item,
      AEH.ANIMAIS_PADRAO.map((an) => ({
        name: an.nome,
        type: "equipamento",
        img: "icons/svg/pawprint.svg",
        system: {
          categoria: "animal",
          quantidade: 1,
          custo: an.custo ?? 0,
          porteAnimal: an.porte || "grande",
          descricao: an.descricao || ""
        }
      })),
      "Animais"
    );

    await populatePackIfEmpty(
      "aeh.adversarios",
      Actor,
      AEH.ADVERSARIOS_PADRAO.map((adv) => ({
        name: adv.nome,
        type: "adversario",
        img: adv.categoria === "trevas" || adv.categoria === "sobrenatural" ? "icons/svg/skull.svg" : "icons/svg/combat.svg",
        system: {
          categoria: adv.categoria || "humano",
          saude: { value: adv.saude, max: adv.saude },
          postura: { value: adv.postura, max: adv.postura },
          vontade: { value: adv.vontade, max: adv.vontade },
          perigo: adv.perigo ?? 10,
          loucura: adv.loucura ?? 0,
          armadura: adv.armadura ?? 0,
          fraqueza: adv.fraqueza || "",
          danoReacao: adv.danoReacao ?? 4,
          dadoReacao: adv.dadoReacao || "1d10",
          ataqueReacao: adv.ataqueReacao || "",
          reacoesTabela: adv.reacoesTabela || "",
          habilidades: adv.habilidades || "",
          descricao: adv.descricao || ""
        },
        items: (adv.reacoes ?? []).map((r) => ({
          name: r.nome,
          type: "reacao",
          img: r.dano > 0 ? "icons/svg/sword.svg" : "icons/svg/lightning.svg",
          system: {
            dado: r.dado || "1d10",
            faixa: r.faixa || "1-10",
            dano: r.dano ?? 0,
            exigeTeste: r.exigeTeste !== false,
            atributoDefesa: r.atributoDefesa || "corpo",
            periciaDefesa: r.periciaDefesa ?? "Combate Corporal",
            descricao: r.descricao || ""
          }
        }))
      })),
      "Adversários"
    );
  } catch (err) {
    console.warn("AEH | Aviso ao popular compêndios:", err);
  }
}

export async function abrirCompendioSistema(packKey) {
  const pack = game.packs?.get(`aeh.${packKey}`);
  if (pack) {
    return pack.render(true);
  }
  ui.notifications.warn(`Compêndio aeh.${packKey} não encontrado.`);
}
