"""Gera versões WebP otimizadas das imagens de public/images em public/images/opt.

Uso: python3 scripts/optimize-images.py

Cada foto é gerada nas "variantes" em que aparece no site, já recortada na
proporção exibida (com foco vertical `fy` por foto, 0 = topo, 1 = base) para não
baixar a foto inteira só para mostrar um pedaço dela. Também escreve
src/lib/images.gen.ts com as dimensões e larguras geradas, usado pelo
componente <Picture />. Rode de novo ao adicionar ou trocar uma imagem.
"""

import json
import shutil
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "images"
OUT = SRC / "opt"
MANIFEST = ROOT / "src" / "lib" / "images.gen.ts"

# aspect = largura / altura do recorte (None = foto inteira).
VARIANTS = {
    # Fotos em pé 4:5 (topo, serviços, passos, galeria, topo das páginas de serviço).
    "p45": {"aspect": 0.8, "widths": (360, 540, 720, 899), "quality": 60},
    # Miniatura quadrada das linhas compactas de serviço.
    "mini": {"aspect": 1.0, "widths": (120, 240), "quality": 55},
    # Foto deitada que ocupa 2 colunas da galeria (computador).
    "wide": {"aspect": 1.65, "widths": (640, 960, 1200), "quality": 55},
    # Foto inteira: ampliação ao clicar.
    "full": {"aspect": None, "widths": (640, 900), "quality": 55},
}

# chave: (arquivo, variantes, foco vertical do recorte)
PHOTOS = {
    "munck6": ("munck6.jpeg", ["p45", "full"], 0.0),  # topo da home
    "munck2": ("munck2.jpeg", ["p45", "full"], 0.0),  # poda
    "munck5": ("munck5.jpeg", ["p45", "full"], 0.1),  # remoção
    "poda-cones": ("poda-cones.jpg", ["p45"], 0.44),  # passo 3 (cones na rua)
    "poda-altura": ("poda-altura.jpeg", ["p45"], 0.27),  # passo 4 (lona no chão)
    "poda-fiacao": ("poda-fiacao.jpg", ["p45", "full"], 0.15),
    "palmeira-caminhao": ("palmeira-caminhao.jpg", ["p45", "full"], 0.2),
    "munck1": ("munck1.jpeg", ["p45", "full"], 0.35),
    "palmeira-folhas": ("palmeira-folhas.jpg", ["p45", "full"], 0.4),
    "munck3": ("munck3.jpeg", ["p45", "full"], 0.35),
    "munck4": ("munck4.jpeg", ["wide", "full"], 0.5),
    "palmeiras-munck": ("palmeiras-munck.jpg", ["mini", "p45"], 0.3),
    "cesto-arvore-predio": ("cesto-arvore-predio.webp", ["p45", "full"], 0.2),  # galeria home (celular) e poda
    "cesto-palmeiras-alcance": ("cesto-palmeiras-alcance.webp", ["p45", "full"], 0.2),  # palmeiras
    "cesto-palmeiras-predio": ("cesto-palmeiras-predio.webp", ["p45"], 0.5),  # apoio das palmeiras
    "terreno-limpo": ("terreno-limpo.jpg", ["mini", "p45"], 0.5),
}

# Logos: cortam a margem transparente e saem com altura = 2x a altura exibida.
LOGOS = {
    "icone3": ("icone3.png", 88),  # cabeçalho (40 px)
    "icone3-rodape": ("icone3.png", 112),  # rodapé (56 px)
    "essencis": ("essencis.png", 62),
    "laureano": ("laureano.png", 74),
    "trg-logo": ("trg-logo.png", 68),
    "farm-hill": ("farm-hill.png", 120),
    "logo-arca": ("logo-arca.png", 110),
    "navalsul-1985": ("navalsul-1985.png", 96),
    "bom-jesus-ielusc": ("bom-jesus-ielusc.png", 104),
}
LOGO_QUALITY = 82


def load(name: str) -> Image.Image:
    img = ImageOps.exif_transpose(Image.open(SRC / name))
    return img.convert("RGBA" if img.mode in ("RGBA", "LA", "P") else "RGB")


def crop(img: Image.Image, aspect: float | None, fy: float) -> Image.Image:
    if aspect is None:
        return img
    w, h = img.size
    if w / h > aspect:
        nw = round(h * aspect)
        left = (w - nw) // 2
        return img.crop((left, 0, left + nw, h))
    nh = round(w / aspect)
    top = round((h - nh) * fy)
    return img.crop((0, top, w, top + nh))


def main() -> None:
    shutil.rmtree(OUT, ignore_errors=True)
    OUT.mkdir()
    manifest: dict[str, dict] = {}

    for key, (file, variants, fy) in PHOTOS.items():
        src = load(file).convert("RGB")
        manifest[key] = {}
        for variant in variants:
            spec = VARIANTS[variant]
            img = crop(src, spec["aspect"], fy)
            w, h = img.size
            widths = sorted({min(tw, w) for tw in spec["widths"]})
            for tw in widths:
                img.resize((tw, round(h * tw / w)), Image.LANCZOS).save(
                    OUT / f"{key}-{variant}-{tw}.webp", "WEBP", quality=spec["quality"], method=6
                )
            manifest[key][variant] = {"width": w, "height": h, "widths": widths}

    for key, (file, th) in LOGOS.items():
        src = load(file)
        box = src.getchannel("A").getbbox() if src.mode == "RGBA" else None
        if box:
            src = src.crop(box)
        w, h = src.size
        if h > th:
            w, h = round(w * th / h), th
        src.resize((w, h), Image.LANCZOS).save(OUT / f"{key}.webp", "WEBP", quality=LOGO_QUALITY, method=6)
        manifest[key] = {"logo": {"width": w, "height": h, "widths": [w], "file": f"{key}.webp"}}

    # Favicon: ícone recortado, quadrado, 64 px.
    ico = load("icone3.png")
    ico = ico.crop(ico.getchannel("A").getbbox())
    side = max(ico.size)
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    canvas.paste(ico, ((side - ico.width) // 2, (side - ico.height) // 2))
    canvas.resize((64, 64), Image.LANCZOS).save(OUT / "icone3-64.png", optimize=True)

    MANIFEST.write_text(
        "// Gerado por scripts/optimize-images.py — não edite à mão.\n"
        "export type ImageVariant = { width: number; height: number; widths: number[]; file?: string };\n\n"
        "export const IMAGES = "
        + json.dumps(manifest, indent=2)
        + " satisfies Record<string, Record<string, ImageVariant>>;\n\n"
        "export type ImageName = keyof typeof IMAGES;\n"
    )

    total = sum(f.stat().st_size for f in OUT.iterdir())
    print(f"{len(list(OUT.iterdir()))} arquivos, {total / 1024:.0f} KiB em {OUT}")
    for k in LOGOS:
        v = manifest[k]["logo"]
        print(f"  logo {k}: {v['width']}x{v['height']}")


if __name__ == "__main__":
    main()
