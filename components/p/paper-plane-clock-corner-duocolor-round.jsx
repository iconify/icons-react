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
		"content": `<style>.jm_ijw5to {
  d: path("m7 8l1.553 3.106c.165.33.647.295.763-.055l2.368-7.102a.5.5 0 0 0-.633-.633L3.95 5.684a.414.414 0 0 0-.055.763zm0 0l1-1");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.wx9p5uqgi {
  stroke-opacity: 0.4;
  d: path("M12 17a5 5 0 1 0 10 0a5 5 0 0 0-10 0m5-2v2h2");
}
</style><g class="nrj6p8qat"><path class="wx9p5uqgi"/><path class="jm_ijw5to"/></g>`,
		"fallback": "coolicons:paper-plane-clock-corner-duocolor-round",
	});
}

export default Component;
