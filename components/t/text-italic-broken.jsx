import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hxuoq2znr.css';
import '../../css/w/wr5op1b0a.css';
import '../../css/p/p_1g7dsgg.css';
import '../../css/w/w5brfqcut.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hxuoq2znr"/><path class="wr5op1b0a"/><path class="p_1g7dsgg"/><path class="w5brfqcut"/></g>`,
		"fallback": "fmicon:text-italic-broken",
	});
}

export default Component;
