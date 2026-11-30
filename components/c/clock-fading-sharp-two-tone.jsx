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
		"content": `<style>.dc8wyfg1x {
  d: path("M12 5L12 12L18 12");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oowb8s_kg {
  stroke-opacity: 0.4;
  d: path("M11 2L12 2C17.5228 2 22 6.4772 22 12C22 17.5228 17.5228 22 12 22C9.017 22 6.1897 20.6683 4.29 18.3684L3.99 18.0052M2.336 14.6999L2.18 13.8887C2.0603 13.2662 2 12.6338 2 12C2 11.3662 2.0603 10.7338 2.18 10.1113L2.336 9.3001M3.99 5.9947L4.29 5.6316C5.0992 4.652 6.0876 3.8356 7.2024 3.226L7.7226 2.9415");
}
</style><g class="gp_8x1bzb"><path class="oowb8s_kg"/><path class="dc8wyfg1x"/></g>`,
		"fallback": "keyline-icons:clock-fading-sharp-two-tone",
	});
}

export default Component;
