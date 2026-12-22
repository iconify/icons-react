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
		"content": `<style>.f--s03blw {
  d: path("M3 13h4c.64 0 1.36.36 2 1s1.36 1 2 1h2c.64 0 1.36-.36 2-1s1.36-1 2-1h4v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm2-6l-2 6m16-6l2 6");
}

.iehwmxb4z {
  stroke-opacity: 0.4;
  d: path("m9 8l3 3l3-3m-3 3V3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="iehwmxb4z"/><path class="f--s03blw"/></g>`,
		"fallback": "coolicons:inbox-download-duocolor",
	});
}

export default Component;
