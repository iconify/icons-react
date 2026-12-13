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
		"content": `<style>.byztpc94x {
  fill: var(--svg-color--005892, #005892);
  d: path("M15.44 21.89a2.97 2.97 0 0 0-.5-4.5c-2.3-1.5-3.5-3-3.5-4.9a5.6 5.6 0 0 1 1.8-3.9c-5.3 5.7-6 12-.9 14.28a2.75 2.75 0 0 0 3.1-.99");
}

.f8i8c1-xs {
  stop-color: var(--svg-color--7ad852, #7ad852);
}

.h182mhjgc {
  fill: var(--svg-color--002355, #002355);
  d: path("M11.54 18.3a1.54 1.54 0 0 0-.2-2a3.3 3.3 0 0 1-1.1-2.6c0-.9.3-1.8-.2-.7s-1.9 4.7.2 5.7a1.1 1.1 0 0 0 1.3-.41");
}

.mhjgombvz {
  stop-color: var(--svg-color--ff2953, #ff2953);
}

.mxd8847fv {
  d: path("M18.75 30a3.2 3.2 0 0 1-2.4-1.1a2.67 2.67 0 0 1 .7-4.2c1.9-1.3 3.4-2.9 3.5-5.2c0-2.29-1.6-3.79-3.5-5.19a2.9 2.9 0 0 1-.7-4.3a3.2 3.2 0 0 1 2.4-1.1a7 7 0 0 1 2.3.5c2.4 1 7.8 5.9 7.9 10c0 3.9-5.5 8.97-7.9 9.97a5 5 0 0 1-2.3.62");
}

.mxztwbc6f {
  fill: var(--svg-color--730000, #730000);
  d: path("M20.75 13.5a1.5 1.5 0 0 0 .2 2a4.3 4.3 0 0 1 1.3 2.5a5 5 0 0 1-.1 1.3c.4-.7 2.2-5.6-.1-6.3a1.4 1.4 0 0 0-1.3.5");
}

.pcq--tb9c {
  stop-color: var(--svg-color--3ab38b, #3ab38b);
}

.qphu-rbvz {
  d: path("M10.94 2.54c-2.4 1-7.88 6-7.88 10c0 4.09 5.5 8.97 7.89 9.97a7 7 0 0 0 2.3.5a2.9 2.9 0 0 0 2.2-1.2a3.03 3.03 0 0 0-.5-4.5c-1.9-1.3-3.4-2.5-3.5-4.8c0-2.3 1.6-3.9 3.5-5.2a2.67 2.67 0 0 0 .7-4.2a3 3 0 0 0-2.4-1.1a7 7 0 0 0-2.3.53");
}

.ruwrgtbnm {
  fill: var(--svg-color--670010, #670010);
  d: path("M19.25 12.03a2.2 2.2 0 0 0 .3 3.1a4.8 4.8 0 0 1 1.7 4a4 4 0 0 1-.5 2.4c2.7-3 3.6-8.8.4-10.2a1.54 1.54 0 0 0-1.9.7");
}

.s9aa6ccux {
  fill: var(--svg-color--470000, #470000);
  d: path("M16.26 10.04a2.82 2.82 0 0 0 .8 4.3c2.3 1.6 3.4 3.29 3.4 5.19a5.6 5.6 0 0 1-1.8 3.9c5.49-3.9 5.99-12 .9-14.28a3 3 0 0 0-3.3.89");
  opacity: var(--svg-opacity--0-6, 0.6);
}

.t1vpry1bs {
  stop-color: var(--svg-color--00bfc9, #00bfc9);
}

.thyzzlbwg {
  fill: var(--svg-color--00418e, #00418e);
  d: path("M13 19.8a2.3 2.3 0 0 0-.3-3.1a4.8 4.8 0 0 1-1.66-4a4.3 4.3 0 0 1 1.1-2.7c-3.4 3.9-4.4 9-1.1 10.6a1.9 1.9 0 0 0 2-.8");
}

.vo483ac5c {
  stop-color: var(--svg-color--ea3333, #ea3333);
}
</style><defs><linearGradient id="SVGjOGAwbzJ" x1="10" x2="14" y1="2" y2="26" gradientUnits="userSpaceOnUse"><stop class="f8i8c1-xs"/><stop offset=".54" class="pcq--tb9c"/><stop offset="1" class="t1vpry1bs"/></linearGradient><linearGradient id="SVGCg7JsdQD" x1="24" x2="9" y1="7" y2="26" href="#SVGjOGAwbzJ"><stop class="mhjgombvz"/><stop offset="1" class="vo483ac5c"/></linearGradient></defs><path fill="url(#SVGjOGAwbzJ)" class="qphu-rbvz"/><path class="byztpc94x"/><path class="thyzzlbwg"/><path class="h182mhjgc"/><path fill="url(#SVGCg7JsdQD)" class="mxd8847fv"/><path class="s9aa6ccux"/><path class="ruwrgtbnm"/><path class="mxztwbc6f"/>`,
		"fallback": "vscode-icons:file-type-stylable",
	});
}

export default Component;
