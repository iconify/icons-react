import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.bgjt_ibpq {
  stop-color: var(--svg-color--ffa800, #ffa800);
}

.bwkdhox2i {
  stop-color: var(--svg-color--41d1ff, #41d1ff);
}

.cs-eh8b6j {
  stop-color: var(--svg-color--bd36ff, #bd36ff);
}

.fislezrni {
  d: path("m27.03 12.58l-7.1 2.46a.3.3 0 0 0-.18.28l.64 7.74c.02.19.2.3.37.24l1.96-.76a.27.27 0 0 1 .37.27l-.18 3.08c-.01.2.2.35.39.27l1.2-.56a.27.27 0 0 1 .38.26l-.3 4.84c-.01.3.4.4.52.13l.08-.18l4.25-12.85c.07-.21-.13-.42-.34-.34l-2.04.7a.27.27 0 0 1-.36-.3l.7-4.98a.27.27 0 0 0-.36-.3");
}

.g42qkjuof {
  stop-color: var(--svg-color--ffdd35, #ffdd35);
}

.jq6jgvb-r {
  fill: var(--svg-color--fff, #fff);
  d: path("M14.78 13.18a.8.8 0 0 1 .65-.88l10.63-1.52a.77.77 0 0 1 .87.67l2.13 15.38a.8.8 0 0 1-.65.87l-10.63 1.52a.77.77 0 0 1-.87-.66z");
}

.of_frvb8m {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.rwfxvpb_h {
  stop-color: var(--svg-color--ffea83, #ffea83);
}

.sz7be0bvx {
  stop-color: var(--svg-color--49c7ff, #49c7ff);
}

.tpo-93bpo {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.uo-3tubpi {
  d: path("M5.04 7.88a3.7 3.7 0 0 1 3.13-4.21L33.68.04a3.7 3.7 0 0 1 4.16 3.17l5.12 36.91a3.7 3.7 0 0 1-3.13 4.21l-25.51 3.63a3.7 3.7 0 0 1-4.16-3.17z");
}

.wp0m47b1c {
  d: path("m33.19 14.92l-7.34 19.24a.54.54 0 0 1-.93.13L12.34 17.83a.54.54 0 0 1 .44-.88l10.13.41l.19-.03l9.41-3.13c.43-.14.84.29.68.72");
}

.zdytijs1i {
  stop-color: var(--svg-color--bd34fe, #bd34fe);
}
</style><defs><linearGradient id="SVGTTe71dIE" x1="6.48" x2="39.05" y1="1.98" y2="48.21" gradientUnits="userSpaceOnUse"><stop offset="0" class="sz7be0bvx"/><stop offset="1" class="cs-eh8b6j"/></linearGradient><linearGradient id="SVGkpi0eezD" x1="11.88" x2="26.73" y1="16.43" y2="31.42" gradientUnits="userSpaceOnUse"><stop offset="0" class="bwkdhox2i"/><stop offset="1" class="zdytijs1i"/></linearGradient><linearGradient id="SVGD1PTecAz" x1="21.81" x2="26.25" y1="13.71" y2="28.81" gradientUnits="userSpaceOnUse"><stop offset="0" class="rwfxvpb_h"/><stop offset=".08" class="g42qkjuof"/><stop offset="1" class="bgjt_ibpq"/></linearGradient></defs><path class="tpo-93bpo"/><path class="of_frvb8m"/><path fill="url(#SVGTTe71dIE)" transform="translate(11.92 10)scale(.41667)" class="uo-3tubpi"/><path class="jq6jgvb-r"/><path fill="url(#SVGkpi0eezD)" transform="translate(11.92 10)scale(.41667)" class="wp0m47b1c"/><path fill="url(#SVGD1PTecAz)" transform="translate(11.92 10)scale(.41667)" class="fislezrni"/>`,
		"fallback": "vscode-icons:folder-type-vitepress-opened",
	});
}

export default Component;
