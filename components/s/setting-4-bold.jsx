import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xf5wu1bqa.css';
import '../../css/w/wuvqew7wu.css';
import '../../css/f/fn3xczeuc.css';
import '../../css/l/lqrxxtbyq.css';
import '../../css/z/zh5z2zb0i.css';
import '../../css/p/pq61qr3po.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xf5wu1bqa"/><path class="wuvqew7wu"/><path class="fn3xczeuc"/><path class="lqrxxtbyq"/><path class="zh5z2zb0i"/><path class="pq61qr3po"/></g>`,
		"fallback": "fmicon:setting-4-bold",
	});
}

export default Component;
