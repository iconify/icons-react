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

.u0kz7t5vh {
  d: path("M11.127 20H3V4h7l2 2h9v5.535");
}

.uvg5t9-zi {
  stroke-opacity: 0.4;
  d: path("m21 18l-3-3l-3 3m3-3v6");
}
</style><g class="nrj6p8qat"><path class="uvg5t9-zi"/><path class="u0kz7t5vh"/></g>`,
		"fallback": "coolicons:folder-upload-corner-duocolor-sharp",
	});
}

export default Component;
