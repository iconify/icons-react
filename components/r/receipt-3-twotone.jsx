import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/enit8pr6o.css';
import '../../css/p/pwn62jbdx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="enit8pr6o"/><path class="pwn62jbdx"/></g>`,
		"fallback": "fmicon:receipt-3-twotone",
	});
}

export default Component;
