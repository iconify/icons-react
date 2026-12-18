import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sqoy66bdt.css';
import '../../css/y/yqb0a6k_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sqoy66bdt"/><path class="yqb0a6k_l"/></g>`,
		"fallback": "nodo:lotus",
	});
}

export default Component;
