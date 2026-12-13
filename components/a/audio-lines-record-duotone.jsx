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
		"content": `<style>.c4_p8onea {
  fill: currentColor;
  d: path("M16.5 15C17.3284 15 18 15.6716 18 16.5C18 17.3284 17.3284 18 16.5 18C15.6716 18 15 17.3284 15 16.5C15 15.6716 15.6716 15 16.5 15Z");
  stroke: none;
}

.lkwhskfpt {
  stroke-opacity: 0.4;
  d: path("M3 10L3 14M7 6L7 18M11 3L11 10M15 6L15 8M19 7L19 8");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zcbf_tbuo {
  d: path("M16.5 12C18.9853 12 21 14.0147 21 16.5C21 18.9853 18.9853 21 16.5 21C14.0147 21 12 18.9853 12 16.5C12 14.0147 14.0147 12 16.5 12Z");
}
</style><g class="nrj6p8qat"><path class="lkwhskfpt"/><path class="zcbf_tbuo"/><path class="c4_p8onea"/></g>`,
		"fallback": "keyline-icons:audio-lines-record-duotone",
	});
}

export default Component;
