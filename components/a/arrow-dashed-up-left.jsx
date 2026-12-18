import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/psx4j0iry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="18.25" x2="17.5" y1="18.25" y2="17.5"/><line x1="14.75" x2="13.75" y1="14.75" y2="13.75"/><line x1="10.75" x2="6" y1="10.75" y2="6"/><path class="psx4j0iry"/></g>`,
		"fallback": "nodo:arrow-dashed-up-left",
	});
}

export default Component;
