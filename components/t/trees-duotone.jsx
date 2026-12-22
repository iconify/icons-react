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

.k-nzu4b2y {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m10 11l2.553 5.106A.62.62 0 0 1 12 17H4a.62.62 0 0 1-.553-.894L6 11H5a.536.536 0 0 1-.445-.832l2.89-4.336a.67.67 0 0 1 1.11 0l2.89 4.336A.534.534 0 0 1 11 11Z");
}

.yhnvw7fyk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m10 11l2.553 5.106A.618.618 0 0 1 12 17H4a.618.618 0 0 1-.553-.894L6 11H5a.535.535 0 0 1-.445-.832l2.89-4.336a.667.667 0 0 1 1.11 0l2.89 4.336A.535.535 0 0 1 11 11zm-2 6v4m6-15l1.445-2.168a.69.69 0 0 1 1.136-.018l3.838 5.372c.243.34 0 .814-.419.814h-2l2.606 6.08A.66.66 0 0 1 20 17h-3m0 0v4");
}
</style><g class="ft5dv1b6b"><path class="k-nzu4b2y"/><path class="yhnvw7fyk"/></g>`,
		"fallback": "coolicons:trees-duotone",
	});
}

export default Component;
