import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u2-ej509e.css';
import '../../css/d/dmzu3ubtm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="5" x2="19" y1="12" y2="12"/><circle class="u2-ej509e"/><circle class="dmzu3ubtm"/></g>`,
		"fallback": "nodo:divide",
	});
}

export default Component;
