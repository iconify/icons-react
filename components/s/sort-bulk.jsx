import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/t/t1-0cnkuc.css';
import '../../css/y/y4rkxjiry.css';
import '../../css/d/dxki-_bid.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="t1-0cnkuc"/><path class="y4rkxjiry"/><path class="dxki-_bid"/></g>`,
		"fallback": "fmicon:sort-bulk",
	});
}

export default Component;
