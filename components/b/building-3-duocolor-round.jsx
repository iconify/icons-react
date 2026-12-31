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
		"content": `<style>.fo6fxlbuf {
  d: path("M3 20h18M5 20v-5.078A4 4 0 0 1 6.501 11.8l1-.8a4 4 0 0 1 4.998 0l1 .8A4 4 0 0 1 15 14.923V20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xvolqibft {
  stroke-opacity: 0.4;
  d: path("M7 11.4V8a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v12");
}
</style><g class="nrj6p8qat"><path class="xvolqibft"/><path class="fo6fxlbuf"/></g>`,
		"fallback": "coolicons:building-3-duocolor-round",
	});
}

export default Component;
