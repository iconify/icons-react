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
		"content": `<style>.kf5sldzpf {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M16.5 9L16.5 4L2 4L2 16L7.2085 16M12.5 9L16.5 9C19.5376 9 22 11.4624 22 14.5C22 17.5376 19.5376 20 16.5 20L12.5 20C9.4624 20 7 17.5376 7 14.5C7 11.4624 9.4624 9 12.5 9ZM16.5 12.2087L16.5 16L12.5 16");
}
</style><path class="kf5sldzpf"/>`,
		"fallback": "keyline-icons:glass-capsule-sharp",
	});
}

export default Component;
