import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sw6pq8uqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sw6pq8uqx"/><line x1="2.75" x2="21.25" y1="12" y2="12"/></g>`,
		"fallback": "nodo:straighten",
	});
}

export default Component;
