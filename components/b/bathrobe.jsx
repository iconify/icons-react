import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i6uym8hie.css';
import '../../css/i/i4u0h-lnz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i6uym8hie"/><line x1="6.75" x2="17.25" y1="13" y2="13"/><path class="i4u0h-lnz"/></g>`,
		"fallback": "nodo:bathrobe",
	});
}

export default Component;
