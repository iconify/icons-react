import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lh2bmolcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lh2bmolcp"/><line x1="9.5" x2="12" y1="3" y2="3"/><line x1="18.5" x2="18.5" y1="9.5" y2="12"/><line x1="3" x2="3" y1="9.5" y2="12"/><line x1="9.5" x2="12" y1="18.5" y2="18.5"/><line x1="15.5" x2="21" y1="18.5" y2="18.5"/><line x1="18.5" x2="18.5" y1="15.5" y2="21"/></g>`,
		"fallback": "nodo:screenshot",
	});
}

export default Component;
