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
		"content": `<style>.g1vyzlb7l {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M1.9818 22.8101L6.1622 1.1899M22.0182 22.8101L17.8378 1.1899M7.18 20.9L8.06 12.1M12 21L12 12M16.82 20.9L15.94 12.1M12 1L12 8");
}
</style><path class="g1vyzlb7l"/>`,
		"fallback": "keyline-icons:crosswalk-sharp-fill",
	});
}

export default Component;
