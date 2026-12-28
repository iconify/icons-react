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
		"content": `<style>.t0wgw5ixs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.5528 3.1055C11.8343 2.9647 12.1657 2.9647 12.4472 3.1055L17.1972 5.4805C17.536 5.6499 17.75 5.9962 17.75 6.3749L17.75 11.5081C17.75 11.8869 17.536 12.2331 17.1972 12.4025L12.4472 14.7775C12.1657 14.9183 11.8343 14.9183 11.5528 14.7775L6.8028 12.4025C6.464 12.2331 6.25 11.8869 6.25 11.5081L6.25 6.3749C6.25 5.9962 6.464 5.6499 6.8028 5.4805ZM6.45 5.8569L12 8.6319L17.55 5.8569M12 8.6319L12 14.8711M22 16.8579C19.4701 19.3877 16.0754 20.8647 12.4999 20.9912C8.9244 21.1176 5.4338 19.8842 2.7315 17.5394M6.1421 16.8579L2 16.8579L2 21");
}
</style><path class="t0wgw5ixs"/>`,
		"fallback": "keyline-icons:box-rotate-left",
	});
}

export default Component;
