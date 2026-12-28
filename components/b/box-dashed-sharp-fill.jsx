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
		"content": `<style>.z5ou7dbal {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7.9012 3.987L12 2L16.0988 3.987M18.3474 5.077L22 6.8477L22 10.95M22 13.05L22 17.1523L18.3474 18.923M16.0988 20.013L12 22L7.9012 20.013M5.6526 18.923L2 17.1523L2 13.05M2 10.95L2 6.8477L5.6526 5.077M7.0218 9.4351L12 12L16.9782 9.4351M12 12L12 17.6");
}
</style><path class="z5ou7dbal"/>`,
		"fallback": "keyline-icons:box-dashed-sharp-fill",
	});
}

export default Component;
