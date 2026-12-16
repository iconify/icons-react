import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/u/u__v-qbuk.css';
import '../../css/x/xrvn9ib_m.css';
import '../../css/v/v5jdyxbhx.css';
import '../../css/i/iicf147yb.css';
import '../../css/h/h2k70yp9k.css';
import '../../css/l/lpz__4vrs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="u__v-qbuk wm-deco"/><path class="wm-deco xrvn9ib_m"/><path class="v5jdyxbhx wm-deco"/><path class="iicf147yb wm-k"/><path class="h2k70yp9k wm-a"/><path class="lpz__4vrs wm-k"/></g>`,
		"fallback": "withicons:volcano-blueprint",
	});
}

export default Component;
