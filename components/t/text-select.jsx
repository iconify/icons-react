import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v3nd0i4qr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v3nd0i4qr"/><line x1="10.5" x2="13.5" y1="3.5" y2="3.5"/><line x1="20.5" x2="20.5" y1="10.5" y2="13.5"/><line x1="10.5" x2="13.5" y1="20.5" y2="20.5"/><line x1="3.5" x2="3.5" y1="10.5" y2="13.5"/><line x1="8" x2="16" y1="8.5" y2="8.5"/><line x1="8" x2="16" y1="12" y2="12"/><line x1="8" x2="13" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:text-select",
	});
}

export default Component;
