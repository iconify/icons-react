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

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qgwnkfc-h {
  stroke-opacity: 0.4;
  d: path("m15 6l-3-3l-3 3m3-3v8");
}
</style><g class="nrj6p8qat"><path class="qgwnkfc-h"/><path class="f--s03blw"/></g>`,
		"fallback": "coolicons:inbox-upload-duocolor",
	});
}

export default Component;
