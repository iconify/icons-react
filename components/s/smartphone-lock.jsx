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
		"content": `<style>.ovf8bcbqe {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M19 10L19 6C19 3.7909 17.2091 2 15 2L9 2C6.7909 2 5 3.7909 5 6L5 18C5 19.8234 6.2332 21.416 7.9985 21.8726M10.5 6L13.5 6M12 18C12 17.4477 12.4477 17 13 17L18 17C18.5523 17 19 17.4477 19 18L19 21C19 21.5523 18.5523 22 18 22L13 22C12.4477 22 12 21.5523 12 21L12 18ZM13.5 17L13.5 15C13.5 13.8954 14.3954 13 15.5 13C16.6046 13 17.5 13.8954 17.5 15L17.5 17");
}
</style><path class="ovf8bcbqe"/>`,
		"fallback": "keyline-icons:smartphone-lock",
	});
}

export default Component;
