import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bmtrkwb6c.css';
import '../../css/c/czv4o1zet.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bmtrkwb6c"/><path class="czv4o1zet"/></g>`,
		"fallback": "nodo:arrow-loop",
	});
}

export default Component;
