import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f0bxknb4o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="7.5" y1="12" y2="12"/><circle class="f0bxknb4o"/><line x1="12.5" x2="20.5" y1="12" y2="12"/></g>`,
		"fallback": "nodo:slider",
	});
}

export default Component;
