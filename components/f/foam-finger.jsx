import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bxus-tpmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bxus-tpmi"/><line x1="6" x2="10" y1="15.25" y2="15.25"/></g>`,
		"fallback": "nodo:foam-finger",
	});
}

export default Component;
