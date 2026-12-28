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
		"content": `<style>.rnwypcwtv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 22L6 2M22 22L18 2M7.2 20L7.9 13M12 20L12 13M16.8 20L16.1 13M12 2L12 7");
}
</style><path class="rnwypcwtv"/>`,
		"fallback": "keyline-icons:crosswalk-fill",
	});
}

export default Component;
