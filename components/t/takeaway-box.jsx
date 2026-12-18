import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/ty-k-qafl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ty-k-qafl"/><line x1="10" x2="9.25" y1="6.5" y2="10"/><line x1="14" x2="14.75" y1="6.5" y2="10"/></g>`,
		"fallback": "nodo:takeaway-box",
	});
}

export default Component;
