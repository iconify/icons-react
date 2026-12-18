import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y7qbk3b1q.css';
import '../../css/t/tc-11ccav.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y7qbk3b1q"/><path class="tc-11ccav"/><line x1="10" x2="10" y1="10.85" y2="19.15"/><line x1="14" x2="14" y1="10.85" y2="19.15"/><line x1="5.25" x2="2.75" y1="15" y2="15"/></g>`,
		"fallback": "nodo:bee",
	});
}

export default Component;
