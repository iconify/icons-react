import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/oxtc3pubf.css';
import '../../css/v/vry-qp7mo.css';
import '../../css/t/t7cfcdxdd.css';
import '../../css/v/vg055bcik.css';
import '../../css/k/krv9f-b1c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="oxtc3pubf"/><path class="vry-qp7mo"/><path class="t7cfcdxdd"/><path class="vg055bcik"/><path class="krv9f-b1c"/></g>`,
		"fallback": "matita:cooking-pot",
	});
}

export default Component;
