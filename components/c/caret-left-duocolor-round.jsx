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
		"content": `<style>.zfvl7xbnr {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 12V9a.414.414 0 0 0-.707-.293l-2.586 2.586a1 1 0 0 0 0 1.414l2.586 2.586c.26.26.707.076.707-.293z");
}
</style><path class="zfvl7xbnr"/>`,
		"fallback": "coolicons:caret-left-duocolor-round",
	});
}

export default Component;
