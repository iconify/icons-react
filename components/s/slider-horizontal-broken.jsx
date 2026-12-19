import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yl4lbgjwr.css';
import '../../css/g/ggp0m5biq.css';
import '../../css/x/xb389lb_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yl4lbgjwr"/><path class="ggp0m5biq"/><path class="xb389lb_v"/></g>`,
		"fallback": "fmicon:slider-horizontal-broken",
	});
}

export default Component;
