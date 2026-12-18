import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cidv6kboi.css';
import '../../css/f/fitygtb8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="cidv6kboi"/><path class="fitygtb8c"/><line x1="13.5" x2="16.5" y1="9" y2="9"/><line x1="7.5" x2="10" y1="6.75" y2="6.75"/><line x1="7.5" x2="10" y1="10.25" y2="10.25"/><line x1="7.5" x2="16.5" y1="14.25" y2="14.25"/><line x1="7.5" x2="13.5" y1="17.75" y2="17.75"/></g>`,
		"fallback": "nodo:report-card",
	});
}

export default Component;
