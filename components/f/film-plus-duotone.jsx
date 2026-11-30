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
		"content": `<style>.b3l6ei15i {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M8 14L14 14L14 21L8 21ZM3.5 7.5L5.5 7.5C5.7761 7.5 6 7.7239 6 8L6 9C6 9.2761 5.7761 9.5 5.5 9.5L3.5 9.5C3.2239 9.5 3 9.2761 3 9L3 8C3 7.7239 3.2239 7.5 3.5 7.5ZM3.5 12L5.5 12C5.7761 12 6 12.2239 6 12.5L6 13.5C6 13.7761 5.7761 14 5.5 14L3.5 14C3.2239 14 3 13.7761 3 13.5L3 12.5C3 12.2239 3.2239 12 3.5 12ZM3.5 16.5L5.5 16.5C5.7761 16.5 6 16.7239 6 17L6 18C6 18.2761 5.7761 18.5 5.5 18.5L3.5 18.5C3.2239 18.5 3 18.2761 3 18L3 17C3 16.7239 3.2239 16.5 3.5 16.5ZM16.5 16.5L18.5 16.5C18.7761 16.5 19 16.7239 19 17L19 18C19 18.2761 18.7761 18.5 18.5 18.5L16.5 18.5C16.2239 18.5 16 18.2761 16 18L16 17C16 16.7239 16.2239 16.5 16.5 16.5Z");
  stroke: none;
}

.djhz9ejxf {
  d: path("M19 2L19 8M16 5L22 5");
}

.lnl-hdcqf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M14 12L20 12C20.5523 12 21 12.4477 21 13L21 19C21 21.2091 19.2091 23 17 23L5 23C2.7909 23 1 21.2091 1 19L1 7C1 4.7909 2.7909 3 5 3L9 3.0001C9.5497 3.0001 9.9958 3.4435 10 3.9922L10 4.0079C9.9958 4.554 9.5539 4.9959 9.0078 5.0001L8 5.0001L8 12.0001Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="lnl-hdcqf"/><path clip-rule="evenodd" class="b3l6ei15i"/><path class="djhz9ejxf"/></g>`,
		"fallback": "keyline-icons:film-plus-duotone",
	});
}

export default Component;
