import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yc1kp2jug.css';
import '../../css/r/riuro9hsb.css';
import '../../css/u/us3sk-5dy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yc1kp2jug"/><path class="riuro9hsb"/><path class="us3sk-5dy"/></g>`,
		"fallback": "fmicon:transaction-minus-broken",
	});
}

export default Component;
