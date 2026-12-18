import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zqhc0s2rd.css';
import '../../css/f/f5qvrbbvv.css';
import '../../css/q/qmdwhczvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="zqhc0s2rd"/><rect class="f5qvrbbvv"/><rect class="qmdwhczvn"/></g>`,
		"fallback": "nodo:poll",
	});
}

export default Component;
