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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s5nkgebjs {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6C2 3.7909 3.7909 2 6 2L18 2C20.2091 2 22 3.7909 22 6L22 18C22 20.2091 20.2091 22 18 22L6 22C3.7909 22 2 20.2091 2 18Z");
  stroke: none;
}

.xgh9ymbzj {
  d: path("M12 16.5C9.7188 14.5517 7 12.875 7 10.375C7 8.7872 8.3431 7.5 10 7.5C10.75 7.5 11.4213 7.773 12 8.25C12.5787 7.773 13.25 7.5 14 7.5C15.6569 7.5 17 8.7872 17 10.375C17 12.875 14.2812 14.5517 12 16.5Z");
}
</style><g class="nrj6p8qat"><path class="s5nkgebjs"/><path class="xgh9ymbzj"/></g>`,
		"fallback": "keyline-icons:square-heart-duotone",
	});
}

export default Component;
