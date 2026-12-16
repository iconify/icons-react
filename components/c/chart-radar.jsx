import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/khclf-bsx.css';
import '../../css/q/qculjccun.css';
import '../../css/r/ryqivkbfo.css';
import '../../css/j/j48qnj8wc.css';
import '../../css/d/dcagj5jnd.css';
import '../../css/k/ks7uxhq2c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="khclf-bsx wm-k"/><path class="qculjccun wm-k"/><path class="ryqivkbfo wm-k"/><path class="j48qnj8wc wm-k"/><path class="dcagj5jnd wm-shine"/><path class="ks7uxhq2c wm-a"/></g>`,
		"fallback": "withicons-anime:chart-radar",
	});
}

export default Component;
