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
		"content": `<style>.mpsy1rb5s {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 10H9a.414.414 0 0 1-.293-.707l2.586-2.586a1 1 0 0 1 1.414 0l2.586 2.586c.26.26.076.707-.293.707zm0 4h3c.369 0 .554.446.293.707l-2.586 2.586a1 1 0 0 1-1.414 0l-2.586-2.586A.414.414 0 0 1 9 14z");
}
</style><path class="mpsy1rb5s"/>`,
		"fallback": "coolicons:caret-up-down-duocolor-round",
	});
}

export default Component;
