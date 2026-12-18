import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uy27uhg2l.css';
import '../../css/z/zt_2n1bgt.css';
import '../../css/w/wlbhb2b0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uy27uhg2l"/><path class="zt_2n1bgt"/><line x1="11.25" x2="5" y1="10.5" y2="5"/><path class="wlbhb2b0q"/></g>`,
		"fallback": "nodo:oil-can",
	});
}

export default Component;
