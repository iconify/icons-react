import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bmvl1_bxn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="21" y2="10.5"/><path class="bmvl1_bxn"/><line x1="7.5" x2="16.5" y1="21" y2="21"/></g>`,
		"fallback": "nodo:sprout",
	});
}

export default Component;
