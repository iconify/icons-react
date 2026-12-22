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

.pkbl_6tlo {
  stroke-opacity: 0.4;
  d: path("m15 18l3 3l3-3m-3 3v-6");
}

.qlg42vbbo {
  d: path("M4 8v12h7.127M20 11.127V8M4 8l2-4h12l2 4M4 8h16");
}
</style><g class="nrj6p8qat"><path class="pkbl_6tlo"/><path class="qlg42vbbo"/></g>`,
		"fallback": "coolicons:package-download-corner-duocolor-sharp",
	});
}

export default Component;
