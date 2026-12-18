import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/do6k9525e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="do6k9525e"/><line x1="3.5" x2="13.5" y1="20.5" y2="10.5"/></g>`,
		"fallback": "nodo:leaf",
	});
}

export default Component;
