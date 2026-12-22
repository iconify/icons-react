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
		"content": `<style>.lzgx9mbnx {
  d: path("M12 19.458A18.5 18.5 0 0 1 10 21c-3-2-7-6-7-11a7 7 0 1 1 14 0q0 .525-.057 1.035M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.snvsslg2b {
  stroke-opacity: 0.4;
  d: path("m19 15l-3 3h4l-3 3");
}
</style><g class="nrj6p8qat"><path class="snvsslg2b"/><path class="lzgx9mbnx"/></g>`,
		"fallback": "coolicons:map-pin-zap-corner-duocolor-sharp",
	});
}

export default Component;
