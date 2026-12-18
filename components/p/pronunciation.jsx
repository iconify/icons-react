import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f47dg8bxz.css';
import '../../css/i/ivjprnb2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f47dg8bxz"/><line x1="4.6" x2="10.9" y1="14.5" y2="14.5"/><path class="ivjprnb2z"/></g>`,
		"fallback": "nodo:pronunciation",
	});
}

export default Component;
