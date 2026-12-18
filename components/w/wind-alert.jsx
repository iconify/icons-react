import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/chym7pn-p.css';
import '../../css/c/cubv_ibhf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="chym7pn-p"/><line x1="3" x2="9.5" y1="17" y2="17"/><path class="cubv_ibhf"/></g>`,
		"fallback": "nodo:wind-alert",
	});
}

export default Component;
