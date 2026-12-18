import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wmmuofbkb.css';
import '../../css/v/vm64t1bnc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wmmuofbkb"/><path class="vm64t1bnc"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:database-off",
	});
}

export default Component;
