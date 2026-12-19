import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hezi9-12d.css';
import '../../css/n/ntdm4okxz.css';
import '../../css/u/uzpwp6bvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hezi9-12d"/><path class="ntdm4okxz"/><path class="uzpwp6bvn"/></g>`,
		"fallback": "fmicon:lamp-charge-outline",
	});
}

export default Component;
