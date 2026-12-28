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
		"content": `<style>.krcaopi1d {
  fill: currentColor;
  d: path("M13.5 4C13.5 4.8285 12.8285 5.5 12 5.5C11.1715 5.5 10.5 4.8285 10.5 4C10.5 3.1715 11.1715 2.5 12 2.5C12.8285 2.5 13.5 3.1715 13.5 4Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.psctoyb3m {
  stroke-opacity: 0.4;
  d: path("M2 6L22 2");
}

.z8io_8isr {
  d: path("M12 4L12 17M4.6 9.9L6.4518 15.6164C6.719 16.4413 7.4873 17 8.3544 17L15.2459 17C16.0637 17 16.7992 17.4979 17.1029 18.2572L18.6 22");
}
</style><g class="nrj6p8qat"><path class="psctoyb3m"/><path class="z8io_8isr"/><path class="krcaopi1d"/></g>`,
		"fallback": "keyline-icons:chairlift-two-tone",
	});
}

export default Component;
