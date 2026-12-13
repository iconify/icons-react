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
		"content": `<style>.d-j9zybbe {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 2C6.4772 2 2 6.4772 2 12C2 17.5228 6.4772 22 12 22C17.5228 22 22 17.5228 22 12M12 17.5L12 12L9 7M16 2L22 2L16 8L22 8");
}
</style><path class="d-j9zybbe"/>`,
		"fallback": "keyline-icons:clock-z",
	});
}

export default Component;
