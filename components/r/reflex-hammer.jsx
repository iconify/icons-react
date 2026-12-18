import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x2uc2bg9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x2uc2bg9n"/><line x1="9.4" x2="19.75" y1="9.4" y2="19.75"/></g>`,
		"fallback": "nodo:reflex-hammer",
	});
}

export default Component;
