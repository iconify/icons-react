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
		"content": `<style>.dsfvt7-7u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m15.949 10.926l-.01.088l-.011.088l-.012.087l-.013.088l-.014.087l-.015.087l.975.169a4 4 0 0 0-.681.548l-3 3a4 4 0 0 0-.968 4.097l-.66-.731l-.064.058l-.064.057l-.065.057l.653.752A18.5 18.5 0 0 1 10 21c-3-2-7-6-7-11a6.999 6.999 0 1 1 14 0q0 .519-.057 1.035Z");
}

.ft5dv1b6b {
  fill: none;
}

.iyl592bmi {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 19.458A18.5 18.5 0 0 1 10 21c-3-2-7-6-7-11a7 7 0 1 1 14 0q0 .525-.057 1.035M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9m11 6l-3 3h4l-3 3");
}
</style><g class="ft5dv1b6b"><path class="dsfvt7-7u"/><path class="iyl592bmi"/></g>`,
		"fallback": "coolicons:map-pin-zap-corner-duotone-round",
	});
}

export default Component;
