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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.u8dq814hv {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M16.5 11C19.5376 11 22 13.4624 22 16.5C22 19.5376 19.5376 22 16.5 22C13.4624 22 11 19.5376 11 16.5C11 13.4624 13.4624 11 16.5 11ZM16.5 14.5C15.3954 14.5 14.5 15.3954 14.5 16.5C14.5 17.6046 15.3954 18.5 16.5 18.5C17.6046 18.5 18.5 17.6046 18.5 16.5C18.5 15.3954 17.6046 14.5 16.5 14.5Z");
  stroke: none;
}

.y4dy-0bxd {
  d: path("M3 9L3 15M7 5L7 19M11 2L11 10.5M15 5L15 9M19 6L19 9");
}
</style><g class="gp_8x1bzb"><path class="y4dy-0bxd"/><path clip-rule="evenodd" class="u8dq814hv"/></g>`,
		"fallback": "keyline-icons:audio-lines-record-sharp-fill",
	});
}

export default Component;
