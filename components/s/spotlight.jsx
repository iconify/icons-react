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
		"content": `<style>.e1nzh9o7v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.5619 2.6613C9.7048 2.2645 10.0811 2 10.5028 2L13.4972 2C13.9189 2 14.2952 2.2645 14.4381 2.6613L15.5181 5.6613C15.7527 6.3129 15.2698 7 14.5772 7L9.4228 7C8.7302 7 8.2473 6.3129 8.4819 5.6613L9.5619 2.6613ZM12 16C16.9707 16 21 17.3431 21 19C21 20.6569 16.9707 22 12 22C7.0293 22 3 20.6569 3 19C3 17.3431 7.0293 16 12 16ZM7.4 11L3.8432 17.7321M16.6 11L20.1568 17.7321");
}
</style><path class="e1nzh9o7v"/>`,
		"fallback": "keyline-icons:spotlight",
	});
}

export default Component;
