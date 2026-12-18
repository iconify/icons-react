import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c7q9cg9gy.css';
import '../../css/l/l96uu5bcm.css';
import '../../css/l/lyit6qvbl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="c7q9cg9gy"/><path class="l96uu5bcm"/><rect class="lyit6qvbl"/><line x1="16.25" x2="16.25" y1="8.5" y2="11"/></g>`,
		"fallback": "nodo:person-carrying",
	});
}

export default Component;
