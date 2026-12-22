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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.nb7dt5o6i {
  d: path("M12.345 3.16A1.35 1.35 0 0 1 14.75 4v5H18a1.483 1.483 0 0 1 1.16 2.405l-7.505 9.435A1.35 1.35 0 0 1 9.25 20v-5H6a1.483 1.483 0 0 1-1.16-2.405ZM7.073 13H9.25a2 2 0 0 1 2 2v3.136L16.927 11H14.75a2 2 0 0 1-2-2V5.864Z");
}

.t1y_ggb5i {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m8.592 7.877l3.753-4.717A1.35 1.35 0 0 1 14.75 4v5H18a1.483 1.483 0 0 1 1.16 2.405l-7.505 9.435A1.35 1.35 0 0 1 9.25 20v-5H6a1.483 1.483 0 0 1-1.16-2.405Z");
}
</style><g class="cuyn6tgcc"><path class="t1y_ggb5i"/><path class="nb7dt5o6i"/></g>`,
		"fallback": "coolicons:zap-bulk",
	});
}

export default Component;
