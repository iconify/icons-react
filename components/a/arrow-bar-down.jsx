import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s0vqx42-d.css';
import '../../css/x/xsnatlqjw.css';
import '../../css/n/ned8h8b_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s0vqx42-d"/><path class="xsnatlqjw"/><path class="ned8h8b_q"/></g>`,
		"fallback": "biskit:arrow-bar-down",
	});
}

export default Component;
