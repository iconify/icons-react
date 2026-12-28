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
		"content": `<style>.h4_t3-bct {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7.8042 3L18.0721 3L21.998 13.04L13.9318 20.9983L2.0016 16.9479L7.8042 3ZM12 11.5L7.8042 3M12 11.5L18.0721 3M12 11.5L21.998 13.04M12 11.5L13.9318 20.9983M12 11.5L2.0016 16.9479");
}
</style><path class="h4_t3-bct"/>`,
		"fallback": "keyline-icons:mesh-triangles-sharp",
	});
}

export default Component;
