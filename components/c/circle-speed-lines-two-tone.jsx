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
		"content": `<style>.j17dyfb2s {
  d: path("M17 7C19.7614 7 22 9.2386 22 12C22 14.7614 19.7614 17 17 17C14.2386 17 12 14.7614 12 12C12 9.2386 14.2386 7 17 7ZM2 12L8 12M4.5 7L9.5 7M4.5 17L9.5 17");
}

.lld9y4vfo {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M23 12C23 15.3137 20.3137 18 17 18C13.6863 18 11 15.3137 11 12C11 8.6863 13.6863 6 17 6C20.3137 6 23 8.6863 23 12Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="lld9y4vfo"/><path class="j17dyfb2s"/></g>`,
		"fallback": "keyline-icons:circle-speed-lines-two-tone",
	});
}

export default Component;
