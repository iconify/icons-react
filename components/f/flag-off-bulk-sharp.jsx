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

.iglsly20d {
  d: path("m4.707 1.293l16 16a.999.999 0 1 1-1.414 1.414l-16-16a.999.999 0 1 1 1.414-1.414M3 15a1 1 0 0 1 2 0v6a1 1 0 0 1-2 0Z");
}

.wf7v9fpsp {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.986 4.744L8.414 2.171c1.325.116 2.605.491 3.873.871c1.175.353 2.367.716 3.597.804a7 7 0 0 0 1.77-.091a7.2 7.2 0 0 0 1.899-.649A1 1 0 0 1 21 4v10.757ZM4.641 2.641l13.953 13.953c-1.667.429-3.286.305-4.945-.094c-.652-.157-1.295-.35-1.936-.542c-1.753-.526-3.52-1.055-5.367-.713a7.2 7.2 0 0 0-1.899.649A1 1 0 0 1 3 15V4c0-.379.214-.725.553-.894a10 10 0 0 1 1.088-.465");
}
</style><g class="cuyn6tgcc"><path class="wf7v9fpsp"/><path class="iglsly20d"/></g>`,
		"fallback": "coolicons:flag-off-bulk-sharp",
	});
}

export default Component;
