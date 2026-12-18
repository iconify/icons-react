import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u8c6t3bur.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u8c6t3bur"/><line x1="5" x2="19" y1="17" y2="17"/><line x1="5" x2="19" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:underline-double",
	});
}

export default Component;
