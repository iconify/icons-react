import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_ovf_b8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="5" x2="5" y1="3" y2="21"/><path class="h_ovf_b8f"/><line x1="10" x2="10" y1="5.36" y2="12.31"/><line x1="14.75" x2="14.75" y1="6.18" y2="11.66"/></g>`,
		"fallback": "nodo:windsock",
	});
}

export default Component;
