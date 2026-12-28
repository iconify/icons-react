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
		"content": `<style>.l3ln2lppz {
  d: path("M3 18L7.9393 13.0607C8.5251 12.4749 9.4749 12.4749 10.0607 13.0607L12.0801 15.0801C12.6079 15.6079 13.4436 15.6673 14.0408 15.2194L15.9592 13.7806C16.5564 13.3327 17.3921 13.3921 17.9199 13.9199L21 17");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tq1183nyb {
  fill: currentColor;
  d: path("M9.5 7.5C9.5 8.3285 8.8285 9 8 9C7.1716 9 6.5 8.3285 6.5 7.5C6.5 6.6716 7.1716 6 8 6C8.8285 6 9.5 6.6716 9.5 7.5Z");
  stroke: none;
}

.xr8lttbrb {
  stroke-opacity: 0.4;
  d: path("M3 6C3 4.3431 4.3431 3 6 3M10.5 3L13.5 3M18 3C19.6569 3 21 4.3431 21 6M21 10L21 11.4M21 17L21 18C21 19.6569 19.6569 21 18 21M13.5 21L10.5 21M6 21C4.3431 21 3 19.6569 3 18M3 11.4L3 10");
}
</style><g class="nrj6p8qat"><path class="xr8lttbrb"/><path class="l3ln2lppz"/><path class="tq1183nyb"/></g>`,
		"fallback": "keyline-icons:image-dashed-two-tone",
	});
}

export default Component;
