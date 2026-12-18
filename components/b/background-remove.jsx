import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cypi79q4s.css';
import '../../css/q/q1wd-ab0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="cypi79q4s"/><path class="q1wd-ab0i"/><line x1="11.25" x2="12.75" y1="3" y2="3"/><line x1="3" x2="3" y1="10.75" y2="12.25"/><line x1="21" x2="21" y1="10.75" y2="12.25"/></g>`,
		"fallback": "nodo:background-remove",
	});
}

export default Component;
