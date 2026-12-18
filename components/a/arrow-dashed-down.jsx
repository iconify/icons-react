import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cgeo-xnfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="3.5" y2="4.5"/><line x1="12" x2="12" y1="9" y2="10.5"/><line x1="12" x2="12" y1="15" y2="20"/><path class="cgeo-xnfm"/></g>`,
		"fallback": "nodo:arrow-dashed-down",
	});
}

export default Component;
