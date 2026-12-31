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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qmns5hryc {
  d: path("M3 6h12v12H3Zm12 4l6-3v10l-6-3");
}

.uvtlpe-0r {
  stroke-opacity: 0.4;
  d: path("M6 12h6M9 9v6");
}
</style><g class="nrj6p8qat"><path class="uvtlpe-0r"/><path class="qmns5hryc"/></g>`,
		"fallback": "coolicons:video-plus-duocolor-sharp",
	});
}

export default Component;
