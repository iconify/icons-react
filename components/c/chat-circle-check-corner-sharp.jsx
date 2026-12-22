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
		"content": `<style>.zch_71bam {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.433 20.926A8.9 8.9 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.944-4M15 18l2 2l4-4");
}
</style><path class="zch_71bam"/>`,
		"fallback": "coolicons:chat-circle-check-corner-sharp",
	});
}

export default Component;
