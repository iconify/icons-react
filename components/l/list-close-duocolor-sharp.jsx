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
		"content": `<style>.anp6h7hyp {
  d: path("M3 6h11M3 11h9m-9 5h7");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.sdebrum3m {
  stroke-opacity: 0.4;
  d: path("m16 13l4 4m0-4l-4 4");
}
</style><g class="nrj6p8qat"><path class="sdebrum3m"/><path class="anp6h7hyp"/></g>`,
		"fallback": "coolicons:list-close-duocolor-sharp",
	});
}

export default Component;
