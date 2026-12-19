import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yny0wmb8a.css';
import '../../css/g/ghw3uvlev.css';
import '../../css/j/j2r5nh_vc.css';
import '../../css/t/t79bx8bnq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yny0wmb8a"/><path class="ghw3uvlev"/><path class="j2r5nh_vc"/><path class="t79bx8bnq"/></g>`,
		"fallback": "fmicon:kyber-network-knc-bulk",
	});
}

export default Component;
