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

.s7jl91cmi {
  d: path("M6 17a3 3 0 0 1-3-3v-3a4 4 0 0 1 4-4m6 0h4a4 4 0 0 1 4 4v3a3 3 0 0 1-.129.871M9.101 3.101q.435-.1.899-.101h4a4 4 0 0 1 4 4");
}

.wey49xf7w {
  stroke-opacity: 0.4;
  d: path("M18 18a3 3 0 0 1-3 3H9a3 3 0 0 1 0-6h6M2 2l20 20");
}
</style><g class="nrj6p8qat"><path class="wey49xf7w"/><path class="s7jl91cmi"/></g>`,
		"fallback": "coolicons:printer-off-duocolor-round",
	});
}

export default Component;
