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
		"content": `<style>.a4_r2hr4w {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3L21 3L21 17L7 17L3 21L3 3ZM14 9.5C14 10.8807 12.8807 12 11.5 12C10.1193 12 9 10.8807 9 9.5C9 8.1193 10.1193 7 11.5 7C12.8807 7 14 8.1193 14 9.5ZM13.2678 11.2678L15.2929 13.2929");
}
</style><path class="a4_r2hr4w"/>`,
		"fallback": "keyline-icons:message-square-search-sharp",
	});
}

export default Component;
