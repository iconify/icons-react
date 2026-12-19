import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fw5gdlb_g.css';
import '../../css/w/wc31u6q3e.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/y/yzvkhlnms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fw5gdlb_g"/><path class="wc31u6q3e"/><path class="qkllh3m2d"/><path class="yzvkhlnms"/></g>`,
		"fallback": "fmicon:code-2-twotone",
	});
}

export default Component;
