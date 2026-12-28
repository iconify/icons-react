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
		"content": `<style>.ikd0c7bxg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8 2.5C8 2.2239 8.2239 2 8.5 2L15.5 2C15.7761 2 16 2.2239 16 2.5L16 6.7929C16 6.9255 15.9473 7.0527 15.8536 7.1464L13.1464 9.8536C13.0527 9.9473 12.9255 10 12.7929 10L11.2071 10C11.0745 10 10.9473 9.9473 10.8536 9.8536L8.1464 7.1464C8.0527 7.0527 8 6.9255 8 6.7929ZM2 4L8 4M16 4L22 4M8 14L16 14M6 18L18 18M4 22L20 22");
}
</style><path class="ikd0c7bxg"/>`,
		"fallback": "keyline-icons:printer-3d",
	});
}

export default Component;
