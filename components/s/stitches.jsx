import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4.5" x2="19.5" y1="19.5" y2="4.5"/><line x1="5.75" x2="9.25" y1="14.75" y2="18.25"/><line x1="8.75" x2="12.25" y1="11.75" y2="15.25"/><line x1="11.75" x2="15.25" y1="8.75" y2="12.25"/><line x1="14.75" x2="18.25" y1="5.75" y2="9.25"/></g>`,
		"fallback": "nodo:stitches",
	});
}

export default Component;
