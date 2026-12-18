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
		"content": `<g class="hntgybcog"><line x1="5.25" x2="5.25" y1="19.5" y2="15.5"/><line x1="9.75" x2="9.75" y1="19.5" y2="12"/><line x1="14.25" x2="14.25" y1="19.5" y2="8.5"/><line x1="18.75" x2="18.75" y1="19.5" y2="5"/></g>`,
		"fallback": "nodo:signal",
	});
}

export default Component;
