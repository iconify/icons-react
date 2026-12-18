import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p5wkzzbax.css';
import '../../css/f/f3q3z36bu.css';
import '../../css/p/pe3juln9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p5wkzzbax"/><line x1="9.25" x2="14.75" y1="16.5" y2="16.5"/><circle class="f3q3z36bu"/><circle class="pe3juln9z"/><line x1="3" x2="17" y1="10.5" y2="10.5"/><line x1="9.5" x2="9.5" y1="7" y2="10.5"/><line x1="4.5" x2="12.5" y1="4" y2="4"/></g>`,
		"fallback": "nodo:suv",
	});
}

export default Component;
