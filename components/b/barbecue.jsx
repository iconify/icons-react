import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dg8d4nb8b.css';
import '../../css/h/h7_vxwwsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dg8d4nb8b"/><line x1="8" x2="6.25" y1="15.25" y2="20.75"/><line x1="16" x2="17.75" y1="15.25" y2="20.75"/><path class="h7_vxwwsc"/></g>`,
		"fallback": "nodo:barbecue",
	});
}

export default Component;
