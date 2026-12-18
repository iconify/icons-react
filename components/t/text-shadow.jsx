import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4.75" x2="15.75" y1="4" y2="4"/><line x1="10.25" x2="10.25" y1="4" y2="17"/><line x1="13.75" x2="19.25" y1="7.5" y2="7.5"/><line x1="13.75" x2="13.75" y1="7.5" y2="20.5"/></g>`,
		"fallback": "nodo:text-shadow",
	});
}

export default Component;
