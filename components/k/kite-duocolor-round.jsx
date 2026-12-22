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
		"content": `<style>.mvv8hjb0d {
  stroke-opacity: 0.4;
  d: path("M12 18c0 3 5 3 7 3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qf-2qo05l {
  d: path("m17 13l-3.586 3.586a2 2 0 0 1-2.828 0l-6.172-6.172a1.64 1.64 0 0 1 .25-2.523l6.227-4.151a2 2 0 0 1 2.218 0l6.227 4.15a1.64 1.64 0 0 1 .25 2.524zm-5-9v13M4 9h16");
}
</style><g class="nrj6p8qat"><path class="mvv8hjb0d"/><path class="qf-2qo05l"/></g>`,
		"fallback": "coolicons:kite-duocolor-round",
	});
}

export default Component;
