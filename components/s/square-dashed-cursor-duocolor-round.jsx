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
		"content": `<style>.n4s1nzhyt {
  stroke-opacity: 0.4;
  d: path("m11 11l9 3l-4 2l-2 4z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.sautgxbgs {
  d: path("M3 6a3 3 0 0 1 3-3m12 0a3 3 0 0 1 3 3M6 21a3 3 0 0 1-3-3m7-15h4M3 14v-4");
}
</style><g class="nrj6p8qat"><path class="n4s1nzhyt"/><path class="sautgxbgs"/></g>`,
		"fallback": "coolicons:square-dashed-cursor-duocolor-round",
	});
}

export default Component;
