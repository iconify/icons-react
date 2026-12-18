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
		"content": `<g class="hntgybcog"><line x1="5.25" x2="6.5" y1="3.5" y2="3.5"/><line x1="3.5" x2="3.5" y1="5.25" y2="6.5"/><line x1="9.75" x2="14.25" y1="3.5" y2="3.5"/><line x1="3.5" x2="3.5" y1="9.75" y2="14.25"/><line x1="17.5" x2="18.75" y1="3.5" y2="3.5"/><line x1="3.5" x2="3.5" y1="17.5" y2="18.75"/><line x1="5.25" x2="6.5" y1="12" y2="12"/><line x1="12" x2="12" y1="5.25" y2="6.5"/><line x1="9.75" x2="14.25" y1="12" y2="12"/><line x1="12" x2="12" y1="9.75" y2="14.25"/><line x1="17.5" x2="18.75" y1="12" y2="12"/><line x1="12" x2="12" y1="17.5" y2="18.75"/><line x1="5.25" x2="6.5" y1="20.5" y2="20.5"/><line x1="20.5" x2="20.5" y1="5.25" y2="6.5"/><line x1="9.75" x2="14.25" y1="20.5" y2="20.5"/><line x1="20.5" x2="20.5" y1="9.75" y2="14.25"/><line x1="17.5" x2="18.75" y1="20.5" y2="20.5"/><line x1="20.5" x2="20.5" y1="17.5" y2="18.75"/></g>`,
		"fallback": "nodo:border-none",
	});
}

export default Component;
