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
		"content": `<style>.me3v-ob6t {
  d: path("M14.5 12C14.5 13.3807 13.3807 14.5 12 14.5C10.6193 14.5 9.5 13.3807 9.5 12C9.5 10.6193 10.6193 9.5 12 9.5C13.3807 9.5 14.5 10.6193 14.5 12ZM15.375 12L15.75 12M14.3865 14.3865L14.6517 14.6517M12 15.375L12 15.75M9.6135 14.3865L9.3483 14.6517M8.625 12L8.25 12M9.6135 9.6135L9.3483 9.3483M12 8.625L12 8.25M14.3865 9.6135L14.6517 9.3483");
}

.nrj6p8qat {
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
</style><g class="nrj6p8qat"><path class="s5nkgebjs"/><path class="me3v-ob6t"/></g>`,
		"fallback": "keyline-icons:square-cog-duotone",
	});
}

export default Component;
