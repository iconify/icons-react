import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hjru5mbwv.css';
import '../../css/t/txo8htozp.css';
import '../../css/m/mgx6xj9mp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="hjru5mbwv"/><path class="txo8htozp"/><rect class="mgx6xj9mp"/><line x1="7" x2="17" y1="11.5" y2="11.5"/><line x1="7" x2="17" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:punching-bag",
	});
}

export default Component;
