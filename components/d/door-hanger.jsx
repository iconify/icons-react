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
		"content": `<style>.uhfo_jb9b {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 8C6 4.6863 8.6863 2 12 2C15.3137 2 18 4.6863 18 8L18 10.4M18 10.4L18 20C18 21.1046 17.1046 22 16 22L8 22C6.8954 22 6 21.1046 6 20L6 15.4811C6 14.8355 6.4131 14.2623 7.0257 14.0581L18 10.4ZM10 17.8L14 17.8");
}
</style><path class="uhfo_jb9b"/>`,
		"fallback": "keyline-icons:door-hanger",
	});
}

export default Component;
