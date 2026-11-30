import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xa3occbdc.css';
import '../../css/u/ua58tw-lr.css';
import '../../css/e/e_m0ivb6x.css';
import '../../css/y/yb7y-4bqn.css';
import '../../css/s/sr0apmizl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xa3occbdc"/><path class="ua58tw-lr"/><path class="e_m0ivb6x"/><path class="yb7y-4bqn"/><path class="sr0apmizl"/></g>`,
		"fallback": "kubai-line:timeline",
	});
}

export default Component;
