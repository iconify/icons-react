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

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.q2slitbtd {
  fill: currentColor;
  d: path("M18 22C16.175 20.4846 14 19.1806 14 17.2361C14 16.0011 15.0745 15 16.4 15C17 15 17.537 15.2123 18 15.5833C18.463 15.2123 19 15 19.6 15C20.9255 15 22 16.0011 22 17.2361C22 19.1806 19.825 20.4846 18 22Z");
  stroke: none;
}

.rkf-robuz {
  stroke-opacity: 0.4;
  d: path("M10 20L5 20C3.3431 20 2 18.6569 2 17L2 5C2 3.3431 3.3431 2 5 2L17 2C18.6569 2 20 3.3431 20 5L20 11M2 17L6.9393 12.0607C7.5251 11.4749 8.4749 11.4749 9.0607 12.0607L10.9557 13.9557");
}

.wf2ufqvah {
  d: path("M18 22C16.175 20.4846 14 19.1806 14 17.2361C14 16.0011 15.0745 15 16.4 15C17 15 17.537 15.2123 18 15.5833C18.463 15.2123 19 15 19.6 15C20.9255 15 22 16.0011 22 17.2361C22 19.1806 19.825 20.4846 18 22Z");
}
</style><g class="nrj6p8qat"><path class="rkf-robuz"/><path class="br6d62jag"/><path class="q2slitbtd"/><path class="wf2ufqvah"/></g>`,
		"fallback": "keyline-icons:image-heart-duotone",
	});
}

export default Component;
