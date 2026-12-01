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
		"content": `<style>.av-mucysk {
  fill: var(--svg-color--002355, #002355);
  d: path("M11.54 18.29a1.54 1.54 0 0 0-.2-2a3.3 3.3 0 0 1-1.1-2.6c0-.9.3-1.8-.2-.7s-1.9 4.7.2 5.69a1.1 1.1 0 0 0 1.3-.4");
}

.f8i8c1-xs {
  stop-color: var(--svg-color--7ad852, #7ad852);
}

.g5vresnbq {
  fill: var(--svg-color--00418e, #00418e);
  d: path("M13.04 19.78a2.33 2.33 0 0 0-.3-3.1a4.8 4.8 0 0 1-1.7-4a4.3 4.3 0 0 1 1.1-2.7c-3.4 3.9-4.4 9-1.1 10.6a1.9 1.9 0 0 0 2-.8");
}

.gfj6jsb_j {
  d: path("M18.76 30a3.2 3.2 0 0 1-2.4-1.1a2.67 2.67 0 0 1 .7-4.2c1.9-1.3 3.4-2.9 3.5-5.2c0-2.3-1.6-3.8-3.5-5.2a2.9 2.9 0 0 1-.7-4.3a3.2 3.2 0 0 1 2.4-1.1a7 7 0 0 1 2.3.5c2.4 1 7.8 5.9 7.9 10c0 3.9-5.5 8.98-7.9 9.98a5 5 0 0 1-2.3.62");
}

.mhjgombvz {
  stop-color: var(--svg-color--ff2953, #ff2953);
}

.neycgh0rk {
  d: path("M10.94 2.5c-2.4 1-7.89 6-7.89 10c0 4.1 5.5 8.98 7.9 9.98a7 7 0 0 0 2.3.5a2.9 2.9 0 0 0 2.2-1.2a3.03 3.03 0 0 0-.5-4.5c-1.9-1.3-3.4-2.5-3.5-4.8c0-2.3 1.6-3.9 3.5-5.2a2.67 2.67 0 0 0 .7-4.2a3 3 0 0 0-2.4-1.1a7 7 0 0 0-2.3.52");
}

.nzp3het0q {
  fill: var(--svg-color--005892, #005892);
  d: path("M15.44 21.88a2.97 2.97 0 0 0-.5-4.5c-2.3-1.5-3.5-3-3.5-4.9a5.6 5.6 0 0 1 1.8-3.9c-5.3 5.7-6 12-.9 14.29a2.75 2.75 0 0 0 3.1-.99");
}

.pcq--tb9c {
  stop-color: var(--svg-color--3ab38b, #3ab38b);
}

.t1vpry1bs {
  stop-color: var(--svg-color--00bfc9, #00bfc9);
}

.urp8h0olw {
  fill: var(--svg-color--730000, #730000);
  d: path("M20.76 13.52a1.54 1.54 0 0 0 .2 2a4.3 4.3 0 0 1 1.3 2.5a5 5 0 0 1-.1 1.3c.4-.7 2.2-5.6-.1-6.3a1.4 1.4 0 0 0-1.3.5");
}

.v_7v-1vrq {
  fill: var(--svg-color--670010, #670010);
  d: path("M19.26 12.02a2.2 2.2 0 0 0 .3 3.1a4.8 4.8 0 0 1 1.7 4a4 4 0 0 1-.5 2.4c2.7-3 3.6-8.8.4-10.2a1.54 1.54 0 0 0-1.9.7");
}

.vo483ac5c {
  stop-color: var(--svg-color--ea3333, #ea3333);
}

.wqn5yeb8y {
  fill: var(--svg-color--470000, #470000);
  d: path("M16.26 10.02a2.82 2.82 0 0 0 .8 4.3c2.3 1.6 3.4 3.3 3.4 5.2a5.6 5.6 0 0 1-1.8 3.9c5.5-3.9 6-12 .9-14.29a3 3 0 0 0-3.3.89");
  opacity: var(--svg-opacity--0-6, 0.6);
}
</style><g transform="translate(0 .2)scale(.98886)"><defs><linearGradient id="SVGTiSjacsH" x1="-1947.84" x2="-1947.71" y1="-2006.67" y2="-2005.52" gradientTransform="matrix(12.867 0 0 21.023 25072.47 42188.47)" gradientUnits="userSpaceOnUse"><stop offset="0" class="f8i8c1-xs"/><stop offset=".54" class="pcq--tb9c"/><stop offset="1" class="t1vpry1bs"/></linearGradient><linearGradient id="SVGw1s5vcZC" x1="-1958.9" x2="-1959.48" y1="-1999.71" y2="-1998.53" gradientTransform="matrix(12.805 0 0 21.012 25107.68 42025.3)" gradientUnits="userSpaceOnUse"><stop offset="0" class="mhjgombvz"/><stop offset="1" class="vo483ac5c"/></linearGradient></defs><path fill="url(#SVGTiSjacsH)" class="neycgh0rk"/><path class="nzp3het0q"/><path class="g5vresnbq"/><path class="av-mucysk"/><path fill="url(#SVGw1s5vcZC)" class="gfj6jsb_j"/><path class="wqn5yeb8y"/><path class="v_7v-1vrq"/><path class="urp8h0olw"/></g>`,
		"fallback": "vscode-icons:file-type-stylable",
	});
}

export default Component;
