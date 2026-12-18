import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s4cod-0cm.css';
import '../../css/q/qbv0uhbjj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s4cod-0cm"/><path class="qbv0uhbjj"/><line x1="11.5" x2="11.5" y1="7.5" y2="5"/><line x1="17.5" x2="17.5" y1="7.5" y2="5"/><line x1="7.5" x2="5" y1="11.5" y2="11.5"/><line x1="7.5" x2="5" y1="17.5" y2="17.5"/><line x1="14.5" x2="14.5" y1="10.5" y2="13.5"/><line x1="14.5" x2="14.5" y1="17" y2="20"/></g>`,
		"fallback": "nodo:guides",
	});
}

export default Component;
