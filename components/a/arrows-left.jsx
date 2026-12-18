import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dl0xyubfp.css';
import '../../css/e/elrel4q7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="20" x2="4" y1="7" y2="7"/><path class="dl0xyubfp"/><line x1="20" x2="4" y1="17" y2="17"/><path class="elrel4q7x"/></g>`,
		"fallback": "nodo:arrows-left",
	});
}

export default Component;
