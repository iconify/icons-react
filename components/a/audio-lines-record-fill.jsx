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
		"content": `<style>.glme74-xj {
  d: path("M3 10L3 14M7 6L7 18M11 3L11 10M15 6L15 8M19 7L19 8");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.u8dq814hv {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M16.5 11C19.5376 11 22 13.4624 22 16.5C22 19.5376 19.5376 22 16.5 22C13.4624 22 11 19.5376 11 16.5C11 13.4624 13.4624 11 16.5 11ZM16.5 14.5C15.3954 14.5 14.5 15.3954 14.5 16.5C14.5 17.6046 15.3954 18.5 16.5 18.5C17.6046 18.5 18.5 17.6046 18.5 16.5C18.5 15.3954 17.6046 14.5 16.5 14.5Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="glme74-xj"/><path clip-rule="evenodd" class="u8dq814hv"/></g>`,
		"fallback": "keyline-icons:audio-lines-record-fill",
	});
}

export default Component;
