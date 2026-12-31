import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.br6d62jag {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 5C7.8284 5 8.5 5.6716 8.5 6.5C8.5 7.3284 7.8284 8 7 8C6.1716 8 5.5 7.3284 5.5 6.5C5.5 5.6716 6.1716 5 7 5Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.jz801zbgd {
  stroke-opacity: 0.4;
  d: path("M11 20L2 20L2 2L20 2L20 12M2 17L8 11L11.5652 14.5652");
}

.q2slitbtd {
  fill: currentColor;
  d: path("M18 22C16.175 20.4846 14 19.1806 14 17.2361C14 16.0011 15.0745 15 16.4 15C17 15 17.537 15.2123 18 15.5833C18.463 15.2123 19 15 19.6 15C20.9255 15 22 16.0011 22 17.2361C22 19.1806 19.825 20.4846 18 22Z");
  stroke: none;
}

.wf2ufqvah {
  d: path("M18 22C16.175 20.4846 14 19.1806 14 17.2361C14 16.0011 15.0745 15 16.4 15C17 15 17.537 15.2123 18 15.5833C18.463 15.2123 19 15 19.6 15C20.9255 15 22 16.0011 22 17.2361C22 19.1806 19.825 20.4846 18 22Z");
}
</style><g class="gp_8x1bzb"><path class="jz801zbgd"/><path class="br6d62jag"/><path class="q2slitbtd"/><path class="wf2ufqvah"/></g>`,
		"fallback": "keyline-icons:image-heart-sharp-duotone",
	});
}

export default Component;
