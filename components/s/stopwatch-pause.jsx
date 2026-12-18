import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kdarpzbwy.css';
import '../../css/p/p64einmak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kdarpzbwy"/><line x1="10" x2="14" y1="3" y2="3"/><line x1="12" x2="12" y1="3" y2="6"/><line x1="17.75" x2="19.25" y1="7.75" y2="6.25"/><line x1="12" x2="12" y1="13.5" y2="9.5"/><path class="p64einmak"/></g>`,
		"fallback": "nodo:stopwatch-pause",
	});
}

export default Component;
