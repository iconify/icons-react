import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ae2x3ldqu.css';
import '../../css/d/dgs-92b4v.css';
import '../../css/k/kxa4y4bmh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ae2x3ldqu"/><path class="dgs-92b4v"/><path class="kxa4y4bmh"/></g>`,
		"fallback": "nodo:theater-masks",
	});
}

export default Component;
