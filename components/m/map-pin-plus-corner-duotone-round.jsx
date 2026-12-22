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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.l02zbibek {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.715 20.806C6.753 18.748 3 14.843 3 10a7 7 0 1 1 14 0q0 .458-.044.905M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9m7 9h6m-3-3v6");
}

.q64zpqdjf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m15.946 10.953l-.009.071l.977.12a4.01 4.01 0 0 0-2.679 2.49a1 1 0 0 1-.599.598a4.01 4.01 0 0 0-2.549 2.908l-.801 2.845l-.571.821C6.753 18.748 3 14.843 3 10a6.999 6.999 0 1 1 14 0q0 .453-.044.905l-.995-.096l-.007.072Z");
}
</style><g class="ft5dv1b6b"><path class="q64zpqdjf"/><path class="l02zbibek"/></g>`,
		"fallback": "coolicons:map-pin-plus-corner-duotone-round",
	});
}

export default Component;
