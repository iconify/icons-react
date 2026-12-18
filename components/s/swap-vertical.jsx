import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uo-hshi1h.css';
import '../../css/a/alliivber.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="8" x2="8" y1="20" y2="4"/><path class="uo-hshi1h"/><line x1="16" x2="16" y1="4" y2="20"/><path class="alliivber"/></g>`,
		"fallback": "nodo:swap-vertical",
	});
}

export default Component;
