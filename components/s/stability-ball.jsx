import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k3r_oi-4q.css';
import '../../css/b/bb2g69bfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="k3r_oi-4q"/><path class="bb2g69bfq"/><line x1="3" x2="21" y1="21" y2="21"/></g>`,
		"fallback": "nodo:stability-ball",
	});
}

export default Component;
