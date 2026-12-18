import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eowu0ab3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="8.5" x2="6.5" y1="4.5" y2="19.5"/><line x1="13.5" x2="11.5" y1="4.5" y2="19.5"/><line x1="4.5" x2="15.25" y1="9.5" y2="9.5"/><line x1="3.75" x2="14.5" y1="14.5" y2="14.5"/><line x1="19.75" x2="19.75" y1="4.5" y2="14.75"/><circle class="eowu0ab3h"/></g>`,
		"fallback": "nodo:shebang",
	});
}

export default Component;
