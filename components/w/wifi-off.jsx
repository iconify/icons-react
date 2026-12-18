import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dmzu3ubtm.css';
import '../../css/h/h4aw1l6pr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="dmzu3ubtm"/><path class="h4aw1l6pr"/><line x1="3.5" x2="20.5" y1="3.5" y2="20.5"/></g>`,
		"fallback": "nodo:wifi-off",
	});
}

export default Component;
