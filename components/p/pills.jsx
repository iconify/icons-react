import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i7d6-cb6b.css';
import '../../css/n/n8x4ifb9h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="i7d6-cb6b"/><line x1="4.46" x2="11.54" y1="19.04" y2="11.96"/><path class="n8x4ifb9h"/></g>`,
		"fallback": "nodo:pills",
	});
}

export default Component;
