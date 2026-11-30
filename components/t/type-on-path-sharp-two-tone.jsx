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
		"content": `<style>.mhrxphbph {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2.9809 10.8803L2.0003 7.4018L13.3628 4.0005L14.3729 6.9867M7.6109 5.7209L11.0248 15.815M1.7693 20.1319L2 20C9 16 15 14 22 14L23 14");
}
</style><path class="mhrxphbph"/>`,
		"fallback": "keyline-icons:type-on-path-sharp-two-tone",
	});
}

export default Component;
