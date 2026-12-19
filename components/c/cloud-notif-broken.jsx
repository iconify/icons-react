import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/t2d9j4nse.css';
import '../../css/w/we_cc5brk.css';
import '../../css/w/wc-mkpb2s.css';
import '../../css/e/e30xllb_d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="t2d9j4nse"/><path class="we_cc5brk"/><path class="wc-mkpb2s"/><path class="e30xllb_d"/></g>`,
		"fallback": "fmicon:cloud-notif-broken",
	});
}

export default Component;
