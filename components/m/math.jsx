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
		"content": `<g class="hntgybcog"><line x1="7.5" x2="7.5" y1="4.5" y2="10.5"/><line x1="4.5" x2="10.5" y1="7.5" y2="7.5"/><line x1="13.5" x2="19.5" y1="7.5" y2="7.5"/><line x1="5.25" x2="9.75" y1="14.25" y2="18.75"/><line x1="9.75" x2="5.25" y1="14.25" y2="18.75"/><line x1="13.5" x2="19.5" y1="14.75" y2="14.75"/><line x1="13.5" x2="19.5" y1="18.25" y2="18.25"/></g>`,
		"fallback": "nodo:math",
	});
}

export default Component;
