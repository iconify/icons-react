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
		"content": `<style>.kfvf8rafh {
  stroke-opacity: 0.4;
  d: path("M17 15h4v4m0-4l-6 6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xg3h3obam {
  d: path("M3 6c0 1.657 2.686 3 6 3s6-1.343 6-3s-2.686-3-6-3s-6 1.343-6 3m0 0v10c0 1.657 2.686 3 6 3c.704 0 1.379-.061 2-.172m4-7.7V6M3 11c0 1.657 2.686 3 6 3a11 11 0 0 0 2.881-.368");
}
</style><g class="nrj6p8qat"><path class="kfvf8rafh"/><path class="xg3h3obam"/></g>`,
		"fallback": "coolicons:database-share-corner-duocolor-round",
	});
}

export default Component;
