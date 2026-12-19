import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/wqp47ac2a.css';
import '../../css/y/ycnalib7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="wqp47ac2a"/><path class="ycnalib7v"/></g>`,
		"fallback": "fmicon:polygon-matic-twotone",
	});
}

export default Component;
