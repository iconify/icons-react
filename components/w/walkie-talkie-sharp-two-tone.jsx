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
		"content": `<style>.cweipxmob {
  d: path("M7 8L17 8L17 22L7 22ZM9 8L9 1M15 8L15 5M7 13L17 13");
}

.fevhdnbry {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13.5 17.5C13.5 18.3285 12.8285 19 12 19C11.1716 19 10.5 18.3285 10.5 17.5C10.5 16.6716 11.1716 16 12 16C12.8285 16 13.5 16.6716 13.5 17.5Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.mjcl9nbuy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17 7L7 7C6.4477 7 6 7.4477 6 8L6 22C6 22.5523 6.4477 23 7 23L17 23C17.5523 23 18 22.5523 18 22L18 8C18 7.4477 17.5523 7 17 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="mjcl9nbuy"/><path class="cweipxmob"/><path clip-rule="evenodd" class="fevhdnbry"/></g>`,
		"fallback": "keyline-icons:walkie-talkie-sharp-two-tone",
	});
}

export default Component;
