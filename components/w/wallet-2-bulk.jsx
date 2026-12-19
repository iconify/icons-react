import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dc5vknbtb.css';
import '../../css/q/qb5xm4-1x.css';
import '../../css/l/lk6c1cc5t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dc5vknbtb"/><path class="qb5xm4-1x"/><path class="lk6c1cc5t"/></g>`,
		"fallback": "fmicon:wallet-2-bulk",
	});
}

export default Component;
