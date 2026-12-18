import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o0s561ses.css';
import '../../css/i/ik88rynpc.css';
import '../../css/x/xwp1ujbig.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="o0s561ses"/><line x1="12" x2="12" y1="2.75" y2="21.25"/><path class="ik88rynpc"/><circle class="xwp1ujbig"/></g>`,
		"fallback": "nodo:before-after",
	});
}

export default Component;
