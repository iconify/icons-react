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
		"content": `<style>.yian0lebk {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3L2 21L22 21L12 3ZM12.35 9.95L9.95 13.95L14.05 13.95L11.65 17.95");
}
</style><path class="yian0lebk"/>`,
		"fallback": "keyline-icons:triangle-zap-sharp",
	});
}

export default Component;
