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
		"content": `<style>.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.k7by386ms {
  d: path("M16.2002 18.2L20.0002 22");
}

.nbqv38z2h {
  d: path("M4 6V18C4 20.2091 7.5817 22 12 22C12.356 22 12.7065 21.9884 13.0502 21.9658M4 6C4 8.2091 7.5817 10 12 10C16.4183 10 20 8.2091 20 6M4 6C4 3.7909 7.5817 2 12 2C16.4183 2 20 3.7909 20 6M20 6V15.05M20 12C20 13.2739 18.8089 14.4088 16.9531 15.1413M14.0887 15.8623C13.4228 15.9521 12.7226 16 12 16C7.5817 16 4 14.2091 4 12");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.r5ced0b5b {
  d: path("M20.0002 18.2L16.2002 22");
}
</style><g class="hntgybcog"><path class="nbqv38z2h"/><path class="k7by386ms"/><path class="r5ced0b5b"/></g>`,
		"fallback": "solar:database-x-line-duotone",
	});
}

export default Component;
