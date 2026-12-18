import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j96_6vbqv.css';
import '../../css/j/jhgk0ib4y.css';
import '../../css/j/jijhcl4bm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j96_6vbqv"/><circle class="jhgk0ib4y"/><path class="jijhcl4bm"/></g>`,
		"fallback": "nodo:geofence",
	});
}

export default Component;
