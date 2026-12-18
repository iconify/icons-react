import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zy2ci-q1s.css';
import '../../css/l/llpahnxgq.css';
import '../../css/k/kbhdqdbmn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zy2ci-q1s"/><rect class="llpahnxgq"/><path class="kbhdqdbmn"/><line x1="15" x2="18.5" y1="6.5" y2="3"/></g>`,
		"fallback": "nodo:honey",
	});
}

export default Component;
