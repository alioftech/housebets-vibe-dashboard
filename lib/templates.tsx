// Housebets Template Registry
export * from './template-types';
import { TemplateDef } from './template-types';

import { housebetsWins } from './templates/housebets-wins';
import { housebetsSports } from './templates/housebets-sports';
import { housebetsPromos } from './templates/housebets-promos';
import { housebetsCommunity } from './templates/housebets-community';
import { housebetsPuzzles } from './templates/housebets-puzzles';
import { housebetsVertical } from './templates/housebets-vertical';
import { housebetsFun } from './templates/housebets-fun';
import { housebetsInfo } from './templates/housebets-info';
import { housebetsBlog } from './templates/housebets-blog';
import { housebetsStream } from './templates/housebets-stream';
import { housebetsAds } from './templates/housebets-ads';
import { housebetsDisplay } from './templates/housebets-display';
import { housebetsCorp } from './templates/housebets-corp';

// Serialize an inline SVG element into a string
export const serializeSvg = (svgEl: SVGSVGElement) => {
    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    if (!clone.getAttribute('xmlns')) {
        clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    }
    return new XMLSerializer().serializeToString(clone);
};

// Convert an SVG element to a PNG data URL for download
export const svgToPngDataUrl = async (svgEl: SVGSVGElement) => {
    const svgString = serializeSvg(svgEl);
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.src = url;
    await img.decode();
    const widthAttr = svgEl.getAttribute('width');
    const heightAttr = svgEl.getAttribute('height');
    const width = widthAttr ? parseInt(widthAttr, 10) : svgEl.getBoundingClientRect().width;
    const height = heightAttr ? parseInt(heightAttr, 10) : svgEl.getBoundingClientRect().height;
    const canvas = document.createElement('canvas');
    canvas.width = width || 1000;
    canvas.height = height || 1000;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas context missing');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    return canvas.toDataURL('image/png');
};

export const COLOR_OPTIONS = ['#66F9F0', '#F4C430', '#FFFFFF', '#051011'];

export const templates: TemplateDef[] = [
    housebetsWins,
    housebetsSports,
    housebetsPromos,
    housebetsCommunity,
    housebetsPuzzles,
    housebetsVertical,
    housebetsFun,
    housebetsInfo,
    housebetsBlog,
    housebetsStream,
    housebetsAds,
    housebetsDisplay,
    housebetsCorp,
];
