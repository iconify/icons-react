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

.uvg5t9-zi {
  stroke-opacity: 0.4;
  d: path("m21 18l-3-3l-3 3m3-3v6");
}

.va7j04bpe {
  d: path("M11.942 20.765c-.281.15-.602.235-.942.235H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v8.344");
}
</style><g class="nrj6p8qat"><path class="uvg5t9-zi"/><path class="va7j04bpe"/></g>`,
		"fallback": "coolicons:mobile-upload-corner-duocolor",
	});
}

export default Component;
