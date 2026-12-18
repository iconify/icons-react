import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w-e9hqb_q.css';
import '../../css/d/d3jzt3brg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="w-e9hqb_q"/><path class="d3jzt3brg"/></g>`,
		"fallback": "nodo:pulse-oximeter",
	});
}

export default Component;
