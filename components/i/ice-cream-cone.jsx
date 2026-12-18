import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ab4-5elic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ab4-5elic"/><line x1="9.5" x2="14.63" y1="11" y2="16"/><line x1="14.5" x2="9.38" y1="11" y2="16"/></g>`,
		"fallback": "nodo:ice-cream-cone",
	});
}

export default Component;
