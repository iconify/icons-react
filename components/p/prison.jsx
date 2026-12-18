import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i5ruhlb9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="i5ruhlb9z"/><line x1="3.5" x2="20.5" y1="9" y2="9"/><line x1="8.25" x2="8.25" y1="3" y2="21"/><line x1="12" x2="12" y1="3" y2="21"/><line x1="15.75" x2="15.75" y1="3" y2="21"/></g>`,
		"fallback": "nodo:prison",
	});
}

export default Component;
