import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/to6na-m5z.css';
import '../../css/x/xb91asgfg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="to6na-m5z"/><line x1="5.75" x2="5.75" y1="12.5" y2="17"/><line x1="9.75" x2="9.75" y1="12.5" y2="17"/><path class="xb91asgfg"/></g>`,
		"fallback": "nodo:bank-check",
	});
}

export default Component;
