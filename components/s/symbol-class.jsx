import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cidv6kboi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="cidv6kboi"/><line x1="4" x2="20" y1="8" y2="8"/><line x1="4" x2="20" y1="14" y2="14"/><line x1="7.5" x2="13.5" y1="11" y2="11"/><line x1="7.5" x2="15.5" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:symbol-class",
	});
}

export default Component;
