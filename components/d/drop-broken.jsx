import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/yafm3mu6k.css';
import '../../css/n/n1db8rdga.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="yafm3mu6k"/><path class="n1db8rdga"/></g>`,
		"fallback": "fmicon:drop-broken",
	});
}

export default Component;
