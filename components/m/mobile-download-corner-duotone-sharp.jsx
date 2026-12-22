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
		"content": `<style>.avohsfpje {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 13.344h-.986l-.014.005l-.773 3.302a4 4 0 0 0 .308 3.361V21H3V3h10Z");
}

.ft5dv1b6b {
  fill: none;
}

.o-b_wf4li {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 21H3V3h10v10.344M15 18l3 3l3-3m-3 3v-6");
}
</style><g class="ft5dv1b6b"><path class="avohsfpje"/><path class="o-b_wf4li"/></g>`,
		"fallback": "coolicons:mobile-download-corner-duotone-sharp",
	});
}

export default Component;
