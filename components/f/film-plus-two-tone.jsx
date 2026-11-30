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
		"content": `<style>.lfykvjbch {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M21 13L21 19C21 21.2091 19.2091 23 17 23L5 23C2.7909 23 1 21.2091 1 19L1 7C1 4.7909 2.7909 3 5 3L9 3.0001C9.5497 3.0001 9.9958 3.4435 10 3.9922L10 10.0001C10 11.099 10.8863 11.9909 11.9831 12L20 12C20.5523 12 21 12.4477 21 13Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oe2fmtbjv {
  d: path("M20 13L20 19C20 20.6569 18.6569 22 17 22L5 22C3.3431 22 2 20.6569 2 19L2 7C2 5.3431 3.3431 4 5 4L9 4M7 4L7 22M15 13L15 22M2 13L20 13M2 8.5L7 8.5M2 17.5L7 17.5M15 17.5L20 17.5M19 2L19 8M16 5L22 5");
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="lfykvjbch"/><path class="oe2fmtbjv"/></g>`,
		"fallback": "keyline-icons:film-plus-two-tone",
	});
}

export default Component;
