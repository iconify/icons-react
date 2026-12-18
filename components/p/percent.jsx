import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d9u03bx1c.css';
import '../../css/v/vpm8j5w2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="18.5" x2="5.5" y1="5.5" y2="18.5"/><circle class="d9u03bx1c"/><circle class="vpm8j5w2h"/></g>`,
		"fallback": "nodo:percent",
	});
}

export default Component;
