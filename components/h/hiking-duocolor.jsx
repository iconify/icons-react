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
		"content": `<style>.a6uki8byl {
  stroke-opacity: 0.4;
  d: path("M13 5a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}

.hrdk-dbdw {
  d: path("M11 9H8a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3zm0 5l2 3v4m-2-7l-3 7m3-11l3 3h3m0-3v11");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="a6uki8byl"/><path class="hrdk-dbdw"/></g>`,
		"fallback": "coolicons:hiking-duocolor",
	});
}

export default Component;
