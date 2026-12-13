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
		"content": `<style>.ng04mp2st {
  d: path("M12 2L12 22M16 3L16 10M16 14L16 21M20 4L20 6M20 10L20 14M20 18L20 20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xulbh9l8r {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 2L11 2C8.7909 2 7 3.7909 7 6C7 8.2091 8.7909 10 11 10L12 10L12 2ZM12 12L10 12C6.134 12 3 15.134 3 19L3 20C3 21.1046 3.8954 22 5 22L12 22L12 12Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="xulbh9l8r"/><path class="ng04mp2st"/></g>`,
		"fallback": "keyline-icons:user-scan-duotone",
	});
}

export default Component;
