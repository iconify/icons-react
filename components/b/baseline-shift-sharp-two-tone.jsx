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
		"content": `<style>.p3ezxbc9v {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M1.928 14.6273L7 2L12.072 14.6273M4.188 9L9.812 9M19 19L19 2M15.7071 5.2929L19 2L22.2929 5.2929M1 22L23 22");
}
</style><path class="p3ezxbc9v"/>`,
		"fallback": "keyline-icons:baseline-shift-sharp-two-tone",
	});
}

export default Component;
