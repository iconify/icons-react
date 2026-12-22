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
		"content": `<style>.h7-t2qbtf {
  stroke-opacity: 0.4;
  d: path("M15 18h6m-3-3v6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qpcf19njp {
  d: path("M9.715 20.806C6.753 18.748 3 14.843 3 10a7 7 0 1 1 14 0q0 .458-.044.905M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9");
}
</style><g class="nrj6p8qat"><path class="h7-t2qbtf"/><path class="qpcf19njp"/></g>`,
		"fallback": "coolicons:map-pin-plus-corner-duocolor-sharp",
	});
}

export default Component;
