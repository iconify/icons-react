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
		"content": `<style>.amzftob9u {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 11l9.293 9.293c.26.26.076.707-.293.707H5a2 2 0 0 1-2-2V3c0-.369.446-.554.707-.293zM3 9h2m-2 4h4m-4 4h2");
}
</style><path class="amzftob9u"/>`,
		"fallback": "coolicons:ruler-triangle",
	});
}

export default Component;
