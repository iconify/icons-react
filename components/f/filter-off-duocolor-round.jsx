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
		"content": `<style>.g2myyccsk {
  d: path("M12 4h7a1 1 0 0 1 1 1v.172a2 2 0 0 1-.586 1.414L17 9m-2.873 3.127a2 2 0 0 0-.127.701v3.936a2 2 0 0 1-1.106 1.789l-1.105.553A1.236 1.236 0 0 1 10 18v-5.172a2 2 0 0 0-.586-1.414L4.586 6.586A2 2 0 0 1 4 5.172V5a1 1 0 0 1 1-1h1");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rwv5ytb5v {
  stroke-opacity: 0.4;
  d: path("m4 2l14 14");
}
</style><g class="nrj6p8qat"><path class="rwv5ytb5v"/><path class="g2myyccsk"/></g>`,
		"fallback": "coolicons:filter-off-duocolor-round",
	});
}

export default Component;
