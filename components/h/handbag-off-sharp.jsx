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
		"content": `<style>.qihq48g8b {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8.6851 4.7607C9.4042 3.6983 10.6206 3 12 3C14.2091 3 16 4.7909 16 7M20 20L20 21L4 21L4 7L7 7M11.6569 7L20 7L20 15.3431M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="qihq48g8b"/>`,
		"fallback": "keyline-icons:handbag-off-sharp",
	});
}

export default Component;
