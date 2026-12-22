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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.n2yd48b6z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m19.675 9.716l-.658.752l-1.898.904c-.054.025-.111.043-.167.062a4 4 0 0 0-1.296.618a4 4 0 0 0-.995 1.034a1 1 0 0 1-.598.419a4.005 4.005 0 0 0-2.886 5.091c.089.288.044.6-.122.851a1.2 1.2 0 0 0-.201.666V21H4V10l8-7ZM18.9 17.1l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3l.9-1.8Z");
}

.vo-1bhbgm {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.854 21H4V10l8-7l7.675 6.716M18 15.3l.9 1.8l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3Z");
}
</style><g class="ft5dv1b6b"><path class="n2yd48b6z"/><path class="vo-1bhbgm"/></g>`,
		"fallback": "coolicons:house-star-corner-duotone-sharp",
	});
}

export default Component;
