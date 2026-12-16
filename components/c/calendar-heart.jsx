import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/c5l-ykf2w.css';
import '../../css/c/c8d0y1o7w.css';
import '../../css/t/tssptplkx.css';
import '../../css/v/v9nua624n.css';
import '../../css/w/wj8bogbyw.css';
import '../../css/l/lnukl6bxb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="c5l-ykf2w wm-shadow"/><path class="c8d0y1o7w wm-shadow"/><path class="tssptplkx"/><path class="v9nua624n"/><path class="wj8bogbyw"/><path class="lnukl6bxb"/></g>`,
		"fallback": "withicons-brutal:calendar-heart",
	});
}

export default Component;
