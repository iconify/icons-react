import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bpj7nibzm.css';
import '../../css/c/cet680gst.css';
import '../../css/c/cq_l8k2tw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bpj7nibzm"/><path class="cet680gst"/><path class="cq_l8k2tw"/></g>`,
		"fallback": "fmicon:monitor-recorder-bulk",
	});
}

export default Component;
