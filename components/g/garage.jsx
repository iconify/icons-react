import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/irlp8cbso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="irlp8cbso"/><line x1="7.5" x2="16.5" y1="15.25" y2="15.25"/><line x1="7.5" x2="16.5" y1="18" y2="18"/></g>`,
		"fallback": "nodo:garage",
	});
}

export default Component;
