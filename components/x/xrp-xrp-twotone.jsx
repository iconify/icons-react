import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/yc31a-r4p.css';
import '../../css/c/coa9gtb4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="yc31a-r4p"/><path class="coa9gtb4z"/></g>`,
		"fallback": "fmicon:xrp-xrp-twotone",
	});
}

export default Component;
