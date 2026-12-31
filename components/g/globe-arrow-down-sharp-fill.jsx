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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oqg1t9yep {
  d: path("M19 15L19 22M15.7071 18.7071L19 22L22.2929 18.7071");
}

.s2isyic9t {
  fill: currentColor;
  d: path("M12 1C17.6877 1 22.4374 5.3359 22.9545 11L16.9658 11C16.7774 8.2182 15.8031 5.4794 14.0649 3L9.9351 3C8.1969 5.4793 7.2226 8.2182 7.0342 11L3 11L3 13L7.0342 13C7.2658 16.4205 8.6858 19.7761 11.2529 22.6641L11.543 22.9905C5.5621 22.7418 0.878 17.7562 1.0024 11.7715C1.1267 5.7867 6.0139 1 12 1ZM12 3.5713C13.7801 5.8823 14.7568 8.4349 14.958 11L9.042 11C9.2432 8.4349 10.2199 5.8823 12 3.5713Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="s2isyic9t"/><path class="oqg1t9yep"/></g>`,
		"fallback": "keyline-icons:globe-arrow-down-sharp-fill",
	});
}

export default Component;
