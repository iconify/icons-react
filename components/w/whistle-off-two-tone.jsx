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
		"content": `<style>.nlk6lnjax {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5.0448 5.0448C4.4199 5.4008 3.8477 5.8385 3.3431 6.3431C1.8965 7.7898 1 9.7911 1 12C1 16.4183 4.5817 20 9 20C11.9795 20 14.5786 18.3712 15.9554 15.9554ZM21.7692 10.1795C22.5146 9.8689 23 9.1407 23 8.3333L23 6C23 4.8954 22.1046 4 21 4L10.6569 4C10.2524 4 9.8878 4.2436 9.733 4.6173C9.5782 4.991 9.6637 5.4211 9.9497 5.7071L16.1095 11.8668C16.396 12.1534 16.8271 12.2386 17.2012 12.0828Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oscnsubdi {
  d: path("M5.7819 5.7819C3.5351 6.9471 2 9.2943 2 12C2 15.866 5.134 19 9 19C11.7057 19 14.0529 17.4649 15.2181 15.2181M11.4362 11.4362C11.4779 11.6174 11.5 11.8061 11.5 12C11.5 13.3807 10.3807 14.5 9 14.5C7.6193 14.5 6.5 13.3807 6.5 12C6.5 10.6193 7.6193 9.5 9 9.5C9.1939 9.5 9.3826 9.5221 9.5638 9.5638M2 2L22 22");
}
</style><g class="nrj6p8qat"><path class="nlk6lnjax"/><path class="oscnsubdi"/></g>`,
		"fallback": "keyline-icons:whistle-off-two-tone",
	});
}

export default Component;
