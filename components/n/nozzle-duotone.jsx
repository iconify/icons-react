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
		"content": `<style>.aw9vqbsxg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 2L18 2C19.1046 2 20 2.8954 20 4L20 8.8169C20 9.1717 19.8742 9.5149 19.6451 9.7857L13.1451 17.4688C12.546 18.1771 11.454 18.1771 10.8548 17.4687L4.3549 9.7857C4.1258 9.5149 4 9.1717 4 8.8169L4 4C4 2.8954 4.8954 2 6 2Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.r3af1abja {
  d: path("M3 21L21 21");
}

.x2c10nd1p {
  fill: currentColor;
  d: path("M20 8L20 8.8169C20 9.1717 19.8742 9.5149 19.6451 9.7857L13.1451 17.4688C12.546 18.1771 11.454 18.1771 10.8548 17.4687L4.3549 9.7857C4.1258 9.5149 4 9.1717 4 8.8169L4 8Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="aw9vqbsxg"/><path class="x2c10nd1p"/><path class="r3af1abja"/></g>`,
		"fallback": "keyline-icons:nozzle-duotone",
	});
}

export default Component;
