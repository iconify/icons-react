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

.kmejk6e7k {
  d: path("M1.1833 6.0172L22.8167 1.983M12 4L12 17M4.376 9.208L6.9 17L16.6 17L18.851 22.6286");
}

.krcaopi1d {
  fill: currentColor;
  d: path("M13.5 4C13.5 4.8285 12.8285 5.5 12 5.5C11.1715 5.5 10.5 4.8285 10.5 4C10.5 3.1715 11.1715 2.5 12 2.5C12.8285 2.5 13.5 3.1715 13.5 4Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="kmejk6e7k"/><path class="krcaopi1d"/></g>`,
		"fallback": "keyline-icons:chairlift-sharp-fill",
	});
}

export default Component;
