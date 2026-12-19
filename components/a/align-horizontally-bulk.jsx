import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yxbdsi_9z.css';
import '../../css/b/bobi7ib4b.css';
import '../../css/a/acub_6b8i.css';
import '../../css/p/p9_e3gb_o.css';
import '../../css/e/expv8zblz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yxbdsi_9z"/><path class="bobi7ib4b"/><path class="acub_6b8i"/><path class="p9_e3gb_o"/><path class="expv8zblz"/></g>`,
		"fallback": "fmicon:align-horizontally-bulk",
	});
}

export default Component;
