import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/frk_fo64u.css';
import '../../css/g/g-e-w8hgp.css';
import '../../css/c/cecuvlomy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="frk_fo64u"/><path class="g-e-w8hgp"/><line x1="14.5" x2="14.5" y1="7.5" y2="18"/><path class="cecuvlomy"/></g>`,
		"fallback": "nodo:bookend",
	});
}

export default Component;
