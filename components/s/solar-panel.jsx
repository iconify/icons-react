import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/ra5gf82mg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ra5gf82mg"/><line x1="9.85" x2="8.95" y1="4" y2="14.5"/><line x1="14.15" x2="15.05" y1="4" y2="14.5"/><line x1="4.4" x2="19.6" y1="9.25" y2="9.25"/><line x1="12" x2="12" y1="14.5" y2="20.5"/><line x1="8.5" x2="15.5" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:solar-panel",
	});
}

export default Component;
