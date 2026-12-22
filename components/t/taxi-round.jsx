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
		"content": `<style>.er2q_5bam {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 5h4M8 15h.01M16 15h.01M12 18H6a2 2 0 0 1-2-2v-3.056a4 4 0 0 1 .422-1.789L5 10a3.62 3.62 0 0 1 3.236-2h7.528c1.37 0 2.623.774 3.236 2l.578 1.155a4 4 0 0 1 .422 1.79V16a2 2 0 0 1-2 2zm-6 0h2v2H6Zm10 0h2v2h-2ZM3 12h18");
}
</style><path class="er2q_5bam"/>`,
		"fallback": "coolicons:taxi-round",
	});
}

export default Component;
