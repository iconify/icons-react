import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bmifidb5g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bmifidb5g"/><line x1="6.5" x2="17.5" y1="9" y2="9"/><line x1="17.5" x2="17.5" y1="9" y2="13"/><line x1="8" x2="16.5" y1="14.5" y2="20.75"/><line x1="17.25" x2="7" y1="13.5" y2="20.75"/></g>`,
		"fallback": "nodo:camping-chair",
	});
}

export default Component;
