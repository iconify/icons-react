import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xi_vm0dwx.css';
import '../../css/q/ql37r5bli.css';
import '../../css/d/digl-96oi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="xi_vm0dwx"/><path class="ql37r5bli"/><path class="digl-96oi"/></g>`,
		"fallback": "matita:dollar-sign",
	});
}

export default Component;
