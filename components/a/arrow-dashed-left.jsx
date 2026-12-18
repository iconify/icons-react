import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/blb_4qbni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="20.5" x2="19.5" y1="12" y2="12"/><line x1="15" x2="13.5" y1="12" y2="12"/><line x1="9" x2="4" y1="12" y2="12"/><path class="blb_4qbni"/></g>`,
		"fallback": "nodo:arrow-dashed-left",
	});
}

export default Component;
