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
		"content": `<style>.ggvafquye {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.6838 11.4513L17.6838 9.4513C17.7857 9.4173 17.8925 9.4 18 9.4C18.5523 9.4 19 9.8477 19 10.4L19 22C19 22.5523 18.5523 23 18 23L6 23C5.4477 23 5 22.5523 5 22L5 14.4C5 13.9696 5.2754 13.5874 5.6838 13.4513Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pjqzbdbzt {
  d: path("M6 9L6 8C6 4.6863 8.6863 2 12 2C15.3137 2 18 4.6863 18 8L18 10.4M18 10.4L18 22L6 22L6 14.4L18 10.4ZM9 17.8L15 17.8");
}
</style><g class="gp_8x1bzb"><path class="ggvafquye"/><path class="pjqzbdbzt"/></g>`,
		"fallback": "keyline-icons:door-hanger-sharp-two-tone",
	});
}

export default Component;
