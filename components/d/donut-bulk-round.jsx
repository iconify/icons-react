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
		"content": `<style>.a3iyb71dk {
  d: path("M14.023 5.955a1 1 0 1 1-1.576 1.231l-.8-1.024a1 1 0 1 1 1.576-1.231ZM5.928 8.178a1 1 0 1 1 1.97-.347l.225 1.28a1 1 0 0 1-1.969.348Zm11.874-.417a1 1 0 0 1-.518 1.932l-1.256-.337a1 1 0 0 1 .518-1.932Zm-9.487 2.682a4.001 4.001 0 0 1 7.37 3.114a4.001 4.001 0 0 1-7.37-3.114m1.842 2.335a2 2 0 1 0 3.686-1.556a2 2 0 0 0-3.686 1.556m8.362 1.1a1 1 0 1 1-1.765-.939l.61-1.147a1 1 0 1 1 1.766.939Zm-12.875-.779a1 1 0 0 1 1.88.684l-.445 1.222a1 1 0 1 1-1.879-.684Zm8.272 4.981a1 1 0 1 1 .552-1.923l1.249.359a1 1 0 1 1-.551 1.922Zm-5.012.411a1 1 0 0 1-.174-1.993l1.295-.113a1 1 0 0 1 .174 1.992Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.jsswmkbab {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2.786 8.107C4.936 3.02 10.804.639 15.892 2.788s7.469 8.016 5.32 13.104s-8.016 7.469-13.104 5.32S.637 13.195 2.786 8.107M9 12a3 3 0 1 0 6 0a3 3 0 0 0-6 0");
}
</style><g class="cuyn6tgcc"><path class="jsswmkbab"/><path class="a3iyb71dk"/></g>`,
		"fallback": "coolicons:donut-bulk-round",
	});
}

export default Component;
