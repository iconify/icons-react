import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j-vu-xbht.css';
import '../../css/v/vlyo7bcpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j-vu-xbht"/><line x1="3" x2="21" y1="10.5" y2="10.5"/><circle class="vlyo7bcpg"/></g>`,
		"fallback": "nodo:cheese",
	});
}

export default Component;
