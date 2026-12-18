import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x9nimhbxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x9nimhbxp"/><line x1="8" x2="10" y1="12" y2="10"/><line x1="14" x2="16" y1="12" y2="10"/></g>`,
		"fallback": "nodo:safety-goggles",
	});
}

export default Component;
