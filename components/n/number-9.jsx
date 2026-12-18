import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gy1-fi3tq.css';
import '../../css/h/h0rpb8fuu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="gy1-fi3tq"/><path class="h0rpb8fuu"/></g>`,
		"fallback": "nodo:number-9",
	});
}

export default Component;
