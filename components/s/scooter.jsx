import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mb4fs0y8j.css';
import '../../css/y/ym7spzjeu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="mb4fs0y8j"/><circle class="ym7spzjeu"/><line x1="7.75" x2="16.25" y1="17.5" y2="17.5"/><line x1="18.5" x2="15.5" y1="17.5" y2="4.5"/><line x1="13.5" x2="17.5" y1="4.5" y2="4.5"/></g>`,
		"fallback": "nodo:scooter",
	});
}

export default Component;
