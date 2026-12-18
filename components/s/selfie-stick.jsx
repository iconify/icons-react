import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i9l0pyutg.css';
import '../../css/y/y369nk4od.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="i9l0pyutg"/><circle class="y369nk4od"/><line x1="15" x2="4.25" y1="14.75" y2="20.75"/><line x1="6.5" x2="8.5" y1="17.25" y2="20.75"/></g>`,
		"fallback": "nodo:selfie-stick",
	});
}

export default Component;
