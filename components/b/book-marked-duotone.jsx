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
		"content": `<style>.a2a004bjj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 1L17 1C19.2091 1 21 2.7909 21 5L21 18C21 18.4327 20.8596 18.8538 20.6 19.2C20.5351 19.2865 20.5 19.3918 20.5 19.5C20.5 19.6082 20.5351 19.7135 20.6 19.8C20.8596 20.1462 21 20.5673 21 21C21 22.1046 20.1046 23 19 23L6 23C4.3431 23 3 21.6569 3 20L3 5C3 2.7909 4.7909 1 7 1Z");
  stroke: none;
}

.bp9flrisk {
  fill: currentColor;
  d: path("M11 2L11 9.7929C11 10.1905 11.1582 10.5724 11.4393 10.8535L12.9393 12.3535C13.228 12.6422 13.6177 12.7929 14 12.7929C14.3823 12.7929 14.772 12.6422 15.0607 12.3535L16.5607 10.8535C16.8418 10.5724 17 10.1905 17 9.7929L17 2C17 1.4477 16.5523 1 16 1L12 1C11.4477 1 11 1.4477 11 2Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ppllcgt7y {
  d: path("M4 20C4 18.8954 4.8954 18 6 18L20 18M8 6L8 14");
}
</style><g class="nrj6p8qat"><path class="a2a004bjj"/><path class="ppllcgt7y"/><path class="bp9flrisk"/></g>`,
		"fallback": "keyline-icons:book-marked-duotone",
	});
}

export default Component;
