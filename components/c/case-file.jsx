import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dhqsu6bad.css';
import '../../css/c/cwanqab8m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dhqsu6bad"/><line x1="4.5" x2="19.5" y1="8.5" y2="8.5"/><rect class="cwanqab8m"/></g>`,
		"fallback": "nodo:case-file",
	});
}

export default Component;
