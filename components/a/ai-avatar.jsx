import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xii8hmbyr.css';
import '../../css/m/m246rbctq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="xii8hmbyr"/><path class="m246rbctq"/></g>`,
		"fallback": "nodo:ai-avatar",
	});
}

export default Component;
