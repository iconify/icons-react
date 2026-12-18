import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l3jnymb-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l3jnymb-m"/><line x1="17" x2="20.5" y1="13" y2="13"/><line x1="20.5" x2="20.5" y1="9.5" y2="16.5"/><line x1="3.5" x2="17" y1="16" y2="16"/></g>`,
		"fallback": "nodo:vise",
	});
}

export default Component;
