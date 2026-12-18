import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/asfj5kmiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="asfj5kmiw"/><line x1="6.5" x2="5" y1="10" y2="10"/><line x1="8.11" x2="7.05" y1="6.11" y2="5.05"/><line x1="12" x2="12" y1="4.5" y2="3"/><line x1="15.89" x2="16.95" y1="6.11" y2="5.05"/><line x1="17.5" x2="19" y1="10" y2="10"/><line x1="3" x2="21" y1="14.5" y2="14.5"/><line x1="5.5" x2="18.5" y1="18" y2="18"/><line x1="8.5" x2="15.5" y1="21.25" y2="21.25"/></g>`,
		"fallback": "nodo:sun-haze",
	});
}

export default Component;
